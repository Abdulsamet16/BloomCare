using BloomCare.Domain.Common;
using BloomCare.Domain.Enums;

namespace BloomCare.Domain.Entities;

public class CycleLog : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public virtual ApplicationUser? User { get; set; }

    public DateTime StartDate { get; set; }
    public DateTime? EndDate { get; set; }

    public FlowIntensity FlowIntensity { get; set; } = FlowIntensity.Medium;
    public bool HasClots { get; set; }
    public bool HasSpotting { get; set; }
    public string BloodColor { get; set; } = "Kırmızı"; // Kırmızı, Koyu Kırmızı, Pembe, Kahverengi
    
    public int PainLevel { get; set; } // 0 - 10
    public string PainLocations { get; set; } = string.Empty; // Kasık, Bel, Karın, Baş vb. (virgülle ayrılmış)
    public string? Notes { get; set; }
    public string? PhotoUrl { get; set; }

    public int PeriodDurationDays => EndDate.HasValue 
        ? Math.Max(1, (int)(EndDate.Value.Date - StartDate.Date).TotalDays + 1)
        : 5;
}
