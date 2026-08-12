using BloomCare.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Interfaces;

public interface IApplicationDbContext
{
    DbSet<ApplicationUser> Users { get; }
    DbSet<CycleLog> CycleLogs { get; }
    DbSet<DailySymptomLog> SymptomLogs { get; }
    DbSet<DailyMoodLog> MoodLogs { get; }
    DbSet<WaterLog> WaterLogs { get; }
    DbSet<Medication> Medications { get; }
    DbSet<MedicationLog> MedicationLogs { get; }
    DbSet<DailyJournalNote> JournalNotes { get; }
    DbSet<PartnerConnection> PartnerConnections { get; }
    DbSet<SurpriseMessage> SurpriseMessages { get; }
    DbSet<ReminderSetting> ReminderSettings { get; }
    DbSet<NotificationLog> NotificationLogs { get; }
    DbSet<EmailLog> EmailLogs { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
