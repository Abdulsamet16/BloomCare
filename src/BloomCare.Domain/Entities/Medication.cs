using BloomCare.Domain.Common;

namespace BloomCare.Domain.Entities;

public class Medication : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public virtual ApplicationUser? User { get; set; }

    public string Name { get; set; } = string.Empty;
    public string Dosage { get; set; } = string.Empty; // örn: 1 Tablet, 500mg
    public string ScheduledTime { get; set; } = "09:00"; // HH:mm
    public int DurationDays { get; set; } = 7;
    public DateTime StartDate { get; set; } = DateTime.UtcNow.Date;
    public bool SendEmailReminder { get; set; } = true;
    public bool IsActive { get; set; } = true;

    public virtual ICollection<MedicationLog> Logs { get; set; } = new List<MedicationLog>();
}

public class MedicationLog : BaseEntity
{
    public Guid MedicationId { get; set; }
    public virtual Medication? Medication { get; set; }

    public DateTime LogDate { get; set; } = DateTime.UtcNow.Date;
    public bool IsTaken { get; set; }
    public DateTime? TakenAt { get; set; }
}
