using BloomCare.Domain.Common;

namespace BloomCare.Domain.Entities;

public class WaterLog : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public virtual ApplicationUser? User { get; set; }

    public DateTime LogDate { get; set; } = DateTime.UtcNow.Date;
    public int IntakeMl { get; set; } // İçilen miktar (ml)
    public int TargetMl { get; set; } = 2500; // Hedef miktar (ml)
}
