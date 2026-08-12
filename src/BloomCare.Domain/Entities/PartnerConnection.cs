using BloomCare.Domain.Common;
using BloomCare.Domain.Enums;

namespace BloomCare.Domain.Entities;

public class PartnerConnection : BaseEntity
{
    public string PrimaryUserId { get; set; } = string.Empty; // Kadın kullanıcı
    public virtual ApplicationUser? PrimaryUser { get; set; }

    public string PartnerUserId { get; set; } = string.Empty; // Partner kullanıcı
    public virtual ApplicationUser? PartnerUser { get; set; }

    public bool IsApproved { get; set; } = false;
    public PartnerPermissionLevel PermissionLevel { get; set; } = PartnerPermissionLevel.BasicPhaseOnly;
    public bool RemindPartnerChocolate { get; set; } = true; // Regl öncesi partnere çikolata hatırlatması
}
