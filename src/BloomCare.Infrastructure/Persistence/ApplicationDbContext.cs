using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Infrastructure.Persistence;

public class ApplicationDbContext : IdentityDbContext<ApplicationUser>, IApplicationDbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    public DbSet<CycleLog> CycleLogs => Set<CycleLog>();
    public DbSet<DailySymptomLog> SymptomLogs => Set<DailySymptomLog>();
    public DbSet<DailyMoodLog> MoodLogs => Set<DailyMoodLog>();
    public DbSet<WaterLog> WaterLogs => Set<WaterLog>();
    public DbSet<Medication> Medications => Set<Medication>();
    public DbSet<MedicationLog> MedicationLogs => Set<MedicationLog>();
    public DbSet<DailyJournalNote> JournalNotes => Set<DailyJournalNote>();
    public DbSet<PartnerConnection> PartnerConnections => Set<PartnerConnection>();
    public DbSet<SurpriseMessage> SurpriseMessages => Set<SurpriseMessage>();
    public DbSet<ReminderSetting> ReminderSettings => Set<ReminderSetting>();
    public DbSet<NotificationLog> NotificationLogs => Set<NotificationLog>();
    public DbSet<EmailLog> EmailLogs => Set<EmailLog>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<PartnerConnection>()
            .HasOne(p => p.PrimaryUser)
            .WithMany()
            .HasForeignKey(p => p.PrimaryUserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<PartnerConnection>()
            .HasOne(p => p.PartnerUser)
            .WithMany()
            .HasForeignKey(p => p.PartnerUserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
