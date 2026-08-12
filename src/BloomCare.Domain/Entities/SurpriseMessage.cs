using BloomCare.Domain.Common;

namespace BloomCare.Domain.Entities;

public class SurpriseMessage : BaseEntity
{
    public string TargetUserId { get; set; } = string.Empty;
    public virtual ApplicationUser? TargetUser { get; set; }

    public string SenderTitle { get; set; } = "Partnerinden / Admin'den Sürpriz Message ❤️";
    public string MessageText { get; set; } = string.Empty;
    public bool IsRead { get; set; } = false;
    public DateTime? ReadAt { get; set; }
    public string IconEmoji { get; set; } = "❤️";
}
