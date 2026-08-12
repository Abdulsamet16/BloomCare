using BloomCare.Domain.Common;
using BloomCare.Domain.Enums;

namespace BloomCare.Domain.Entities;

public class DailyMoodLog : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public virtual ApplicationUser? User { get; set; }

    public DateTime LogDate { get; set; } = DateTime.UtcNow.Date;
    public MoodType Mood { get; set; } = MoodType.Normal;
    public int Intensity { get; set; } = 3; // 1-5
    public string? Note { get; set; }
}
