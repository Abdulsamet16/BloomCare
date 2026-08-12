using BloomCare.Domain.Common;

namespace BloomCare.Domain.Entities;

public class DailySymptomLog : BaseEntity
{
    public string UserId { get; set; } = string.Empty;
    public virtual ApplicationUser? User { get; set; }

    public DateTime LogDate { get; set; } = DateTime.UtcNow.Date;

    // Belirtiler listesi (JSON veya virgülle ayrılmış text)
    // Kramp, Baş ağrısı, Bulantı, İştah artışı, Tatlı isteği, Bel ağrısı, Karın ağrısı, Gaz, Şişkinlik, Yorgunluk, Üşüme, Terleme, Kas ağrısı, Baş dönmesi, Uyku problemi
    public string SymptomsJson { get; set; } = "[]"; 
    
    public int PainLevel { get; set; } // 0-10
    public string? PainLocations { get; set; }
    public string? Notes { get; set; }
    public string? PhotoUrl { get; set; }
}
