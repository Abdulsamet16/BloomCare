namespace BloomCare.Domain.Enums;

public enum PartnerPermissionLevel
{
    BasicPhaseOnly = 1,   // Sadece Adet Günü / Evre Özeti
    MoodAndPhase = 2,     // Evre + Anlık Ruh Hali
    FullSupport = 3       // Evre + Ruh Hali + Destek Notları (Özel sağlık verileri Gizli)
}
