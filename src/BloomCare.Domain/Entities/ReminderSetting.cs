using BloomCare.Domain.Common;

namespace BloomCare.Domain.Entities;

public class ReminderSetting : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public virtual ApplicationUser? User { get; set; }

    public int PeriodReminderDaysBefore { get; set; } = 2; // Regline 2 gün kaldı
    public bool RemindOvulationDay { get; set; } = true;
    public bool RemindFertileWindowStart { get; set; } = true;
    public bool RemindWaterGoal { get; set; } = true;
    public bool RemindMedication { get; set; } = true;
    public bool RemindDelayedPeriod { get; set; } = true;
    public bool SendWeeklySummaryEmail { get; set; } = true;
}

public class NotificationLog : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string NotificationType { get; set; } = "General"; // PeriodAlert, WaterAlert, Medication, Surprise
    public bool IsRead { get; set; } = false;
}

public class EmailLog : BaseEntity
{
    public string RecipientEmail { get; set; } = string.Empty;
    public string Subject { get; set; } = string.Empty;
    public string BodyHtml { get; set; } = string.Empty;
    public bool IsSent { get; set; } = false;
    public string? ErrorMessage { get; set; }
    public DateTime? SentAt { get; set; }
}
