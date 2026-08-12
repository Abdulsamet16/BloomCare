using Microsoft.AspNetCore.Identity;

namespace BloomCare.Domain.Entities;

public class ApplicationUser : IdentityUser
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public DateTime? BirthDate { get; set; }
    public double? HeightCm { get; set; }
    public double? WeightKg { get; set; }
    public string? BloodType { get; set; }
    public string? Allergies { get; set; }
    public string? ActiveMedicationsSummary { get; set; }
    public string? PhotoUrl { get; set; }
    public string PartnerCode { get; set; } = Guid.NewGuid().ToString("N")[..8].ToUpper();
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation Properties
    public virtual ICollection<CycleLog> CycleLogs { get; set; } = new List<CycleLog>();
    public virtual ICollection<DailySymptomLog> SymptomLogs { get; set; } = new List<DailySymptomLog>();
    public virtual ICollection<DailyMoodLog> MoodLogs { get; set; } = new List<DailyMoodLog>();
    public virtual ICollection<WaterLog> WaterLogs { get; set; } = new List<WaterLog>();
    public virtual ICollection<Medication> Medications { get; set; } = new List<Medication>();
    public virtual ICollection<DailyJournalNote> JournalNotes { get; set; } = new List<DailyJournalNote>();
    public virtual ReminderSetting? ReminderSetting { get; set; }
}
