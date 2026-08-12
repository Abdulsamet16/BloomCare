using BloomCare.Application.Models;

namespace BloomCare.Application.DTOs;

public class DashboardSummaryDto
{
    public PredictionResultDto Prediction { get; set; } = new();
    
    public string? TodayMood { get; set; }
    public List<string> TodaySymptoms { get; set; } = new();
    
    public int TodayWaterIntakeMl { get; set; }
    public int TodayWaterTargetMl { get; set; } = 2500;
    
    public List<MedicationItemDto> TodayMedications { get; set; } = new();
    
    public SurpriseMessageDto? PendingSurpriseMessage { get; set; }
    
    public PartnerSummaryDto? PartnerSummary { get; set; }
}

public class MedicationItemDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Dosage { get; set; } = string.Empty;
    public string ScheduledTime { get; set; } = string.Empty;
    public bool IsTakenToday { get; set; }
}

public class SurpriseMessageDto
{
    public Guid Id { get; set; }
    public string SenderTitle { get; set; } = string.Empty;
    public string MessageText { get; set; } = string.Empty;
    public string IconEmoji { get; set; } = "❤️";
    public DateTime CreatedAt { get; set; }
}

public class PartnerSummaryDto
{
    public bool HasPartner { get; set; }
    public string? PartnerName { get; set; }
    public string StatusNote { get; set; } = string.Empty;
    public bool RemindChocolate { get; set; }
}
