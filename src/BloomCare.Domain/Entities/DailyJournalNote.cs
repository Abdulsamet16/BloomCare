using BloomCare.Domain.Common;

namespace BloomCare.Domain.Entities;

public class DailyJournalNote : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public virtual ApplicationUser? User { get; set; }

    public DateTime NoteDate { get; set; } = DateTime.UtcNow.Date;
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string? MoodEmoji { get; set; }
    public string? PhotoUrl { get; set; }
}
