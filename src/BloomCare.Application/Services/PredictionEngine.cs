using BloomCare.Application.Interfaces;
using BloomCare.Application.Models;
using BloomCare.Domain.Entities;
using BloomCare.Domain.Enums;

namespace BloomCare.Application.Services;

public class PredictionEngine : IPredictionEngine
{
    public PredictionResultDto CalculatePrediction(IEnumerable<CycleLog> userCycles, IEnumerable<DailySymptomLog>? recentSymptoms = null)
    {
        var cycles = userCycles.OrderByDescending(c => c.StartDate).Take(12).ToList();
        
        int avgCycleLength = 28;
        int avgPeriodDuration = 5;

        if (cycles.Count >= 2)
        {
            var intervals = new List<int>();
            for (int i = 0; i < cycles.Count - 1; i++)
            {
                int diff = (int)(cycles[i].StartDate.Date - cycles[i + 1].StartDate.Date).TotalDays;
                if (diff >= 20 && diff <= 45) // Sağlıklı filtreleme
                {
                    intervals.Add(diff);
                }
            }

            if (intervals.Count > 0)
            {
                avgCycleLength = (int)Math.Round(intervals.Average());
            }

            var durations = cycles.Select(c => c.PeriodDurationDays).Where(d => d >= 2 && d <= 12).ToList();
            if (durations.Count > 0)
            {
                avgPeriodDuration = (int)Math.Round(durations.Average());
            }
        }
        else if (cycles.Count == 1)
        {
            avgPeriodDuration = cycles[0].PeriodDurationDays;
        }

        DateTime today = DateTime.UtcNow.Date;
        DateTime lastStart = cycles.FirstOrDefault()?.StartDate.Date ?? today;

        // Döngü tarihi hesaplamaları
        DateTime nextPeriod = lastStart.AddDays(avgCycleLength);
        
        // Eğer sonraki regl tarihi geçmişte kaldıysa bir sonraki döngüye ötele
        while (nextPeriod < today)
        {
            nextPeriod = nextPeriod.AddDays(avgCycleLength);
        }

        DateTime ovulationDate = nextPeriod.AddDays(-14);
        DateTime fertileStart = ovulationDate.AddDays(-5);
        DateTime fertileEnd = ovulationDate.AddDays(1);
        DateTime pmsStart = ovulationDate.AddDays(2);
        DateTime pmsEnd = nextPeriod.AddDays(-1);

        int currentCycleDay = Math.Max(1, (int)(today - lastStart).TotalDays + 1);
        int daysUntilNextPeriod = Math.Max(0, (int)(nextPeriod - today).TotalDays);
        int daysUntilOvulation = (int)(ovulationDate - today).TotalDays;

        // Anlık Evre Belirleme
        CyclePhase phase;
        string phaseDisplayName;
        string phaseDescription;

        if (today >= lastStart && today <= lastStart.AddDays(avgPeriodDuration - 1))
        {
            phase = CyclePhase.Period;
            phaseDisplayName = "Adet Dönemi (Regl)";
            phaseDescription = "Vücudunuz yenileniyor. Dinlenmeye, sıcak kompres yapmaya ve bol sıvı tüketmeye özen gösterin.";
        }
        else if (today == ovulationDate)
        {
            phase = CyclePhase.Ovulation;
            phaseDisplayName = "Yumurtlama (Ovülasyon) Günü 🥚";
            phaseDescription = "Gebe kalma olasılığının en yüksek olduğu zirve gününüzdesiniz.";
        }
        else if (today >= fertileStart && today <= fertileEnd)
        {
            phase = CyclePhase.FertileWindow;
            phaseDisplayName = "Doğurganlık Penceresi 🌸";
            phaseDescription = "Yumurtlama öncesi ve sonrası en yüksek doğurganlık günleri.";
        }
        else if (today >= pmsStart && today <= pmsEnd)
        {
            phase = CyclePhase.PMS;
            phaseDisplayName = "PMS (Adet Öncesi Evre) ☁️";
            phaseDescription = "Hormon seviyelerinde değişim yaşanabilir. Tatlı isteği veya hafif duygusallık normaldir.";
        }
        else if (today < ovulationDate)
        {
            phase = CyclePhase.Follicular;
            phaseDisplayName = "Foliküler Evre ✨";
            phaseDescription = "Östrojen seviyesi yükseliyor. Enerjinizin arttığı, kendinizi harika hissettiğiniz evredesiniz.";
        }
        else
        {
            phase = CyclePhase.Luteal;
            phaseDisplayName = "Luteal Evre 🌙";
            phaseDescription = "Progesteron artıyor. Vücudunuzu dinlendirebilir ve ritminizi yavaşlatabilirsiniz.";
        }

        // Yapay Zeka Önerileri Üretici
        var (aiTitle, aiBody) = GenerateAiAdvice(phase, recentSymptoms);

        return new PredictionResultDto
        {
            AverageCycleLength = avgCycleLength,
            AveragePeriodDuration = avgPeriodDuration,
            LastPeriodStartDate = cycles.FirstOrDefault()?.StartDate,
            NextPeriodStartDate = nextPeriod,
            NextOvulationDate = ovulationDate,
            FertileWindowStartDate = fertileStart,
            FertileWindowEndDate = fertileEnd,
            PmsStartDate = pmsStart,
            PmsEndDate = pmsEnd,
            DaysUntilNextPeriod = daysUntilNextPeriod,
            DaysUntilOvulation = daysUntilOvulation,
            CurrentCycleDay = currentCycleDay,
            CurrentPhase = phase,
            PhaseDisplayName = phaseDisplayName,
            PhaseDescription = phaseDescription,
            AiAdviceTitle = aiTitle,
            AiAdviceBody = aiBody
        };
    }

    private (string title, string body) GenerateAiAdvice(CyclePhase phase, IEnumerable<DailySymptomLog>? recentSymptoms)
    {
        bool hasCramps = recentSymptoms?.Any(s => s.SymptomsJson.Contains("Kramp") || s.SymptomsJson.Contains("Karın ağrısı")) ?? false;
        bool hasHeadache = recentSymptoms?.Any(s => s.SymptomsJson.Contains("Baş ağrısı")) ?? false;

        if (hasCramps)
        {
            return ("Kramp ve Ağrı Destek Önerisi 💖", 
                "Bugün kramp seviyen yüksek görünüyor. Magnezyum açısından zengin besinler (muz, avokado, bitter çikolata) tüketebilir, karnına ılık kompres uygulayıp papatya çayı içebilirsin.");
        }

        if (hasHeadache)
        {
            return ("Baş Ağrısı ve Rahatlama Önerisi 🌿", 
                "Hormonal değişimlere bağlı hafif baş ağrısı hissedebilirsin. Bol su içmeyi, karanlık sessiz bir odada 15 dakika gözlerini dinlendirmeyi ve nane yağı ile şakaklarına hafif masaj yapmayı deneyebilirsin.");
        }

        return phase switch
        {
            CyclePhase.Period => ("Regl Dönemi Öz Bakım Önerisi ☕", 
                "Vücudun yoğun çalışıyor. Bugün kendine ekstra şefkat göster. Bitki çayları, ılık duş ve bol hidrasyon sana çok iyi gelecektir."),
            CyclePhase.Follicular => ("Yüksek Enerji ve Fitness Önerisi ⚡", 
                "Östrojen artışı sayesinde odağın ve enerjin zirvede! Yeni projelere başlamak, spor yapmak ve sosyalleşmek için harika bir gün."),
            CyclePhase.Ovulation or CyclePhase.FertileWindow => ("Doğurganlık ve Canlılık Önerisi 🌸", 
                "Ovülasyon evresindesin. Cildin parlıyor ve enerjin yüksek. Bol yeşillik ve antioksidan zengini gıdalarla vücudunu besle."),
            CyclePhase.PMS => ("PMS Dönemi Rahatlama Önerisi 🧘", 
                "Tatlı isteğin veya hafif hassasiyetin artabilir. Kompleks karbonhidratlar, bitter çikolata ve hafif yürüyüşler serotonin seviyeni dengede tutmaya yardımcı olur."),
            _ => ("Günün Öz Bakım Notu 🌸", 
                "Düzenli su tüketimini ve günlük uyku ritmini korumak hormon dengen için en büyük destektir.")
        };
    }
}
