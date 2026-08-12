using BloomCare.Domain.Enums;

namespace BloomCare.Application.Models;

public class PredictionResultDto
{
    public int AverageCycleLength { get; set; } = 28;
    public int AveragePeriodDuration { get; set; } = 5;
    
    public DateTime? LastPeriodStartDate { get; set; }
    public DateTime NextPeriodStartDate { get; set; }
    public DateTime NextOvulationDate { get; set; }
    
    public DateTime FertileWindowStartDate { get; set; }
    public DateTime FertileWindowEndDate { get; set; }
    
    public DateTime PmsStartDate { get; set; }
    public DateTime PmsEndDate { get; set; }
    
    public int DaysUntilNextPeriod { get; set; }
    public int DaysUntilOvulation { get; set; }
    public int CurrentCycleDay { get; set; }
    
    public CyclePhase CurrentPhase { get; set; } = CyclePhase.Follicular;
    public string PhaseDisplayName { get; set; } = string.Empty;
    public string PhaseDescription { get; set; } = string.Empty;

    public string AiAdviceTitle { get; set; } = string.Empty;
    public string AiAdviceBody { get; set; } = string.Empty;
    public string MedicalDisclaimer { get; set; } = "Bu öneriler yalnızca genel bilgilendirme amaçlıdır; tıbbi tanı veya tedavi yerine geçmez. Şiddetli semptomlarda doktorunuza danışınız.";
}
