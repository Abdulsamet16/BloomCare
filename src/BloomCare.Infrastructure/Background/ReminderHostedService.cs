using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace BloomCare.Infrastructure.Background;

public class ReminderHostedService : BackgroundService
{
    private readonly IServiceProvider _serviceProvider;
    private readonly ILogger<ReminderHostedService> _logger;

    public ReminderHostedService(IServiceProvider serviceProvider, ILogger<ReminderHostedService> logger)
    {
        _serviceProvider = serviceProvider;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("BloomCare Background Reminder Service başlatıldı.");

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                using var scope = _serviceProvider.CreateScope();
                var context = scope.ServiceProvider.GetRequiredService<IApplicationDbContext>();
                var predictionEngine = scope.ServiceProvider.GetRequiredService<IPredictionEngine>();
                var emailService = scope.ServiceProvider.GetRequiredService<IEmailService>();

                DateTime today = DateTime.UtcNow.Date;

                // Partner Çikolata Hatırlatmaları kontrolü
                var connections = await context.PartnerConnections
                    .Where(p => p.IsApproved && p.RemindPartnerChocolate && !p.IsDeleted)
                    .Include(p => p.PrimaryUser)
                    .Include(p => p.PartnerUser)
                    .ToListAsync(stoppingToken);

                foreach (var conn in connections)
                {
                    if (conn.PrimaryUser == null || conn.PartnerUser == null || string.IsNullOrEmpty(conn.PartnerUser.Email))
                        continue;

                    var cycles = await context.CycleLogs
                        .Where(c => c.UserId == conn.PrimaryUserId && !c.IsDeleted)
                        .OrderByDescending(c => c.StartDate)
                        .ToListAsync(stoppingToken);

                    var prediction = predictionEngine.CalculatePrediction(cycles);

                    // Regle 2 gün kala partnere çikolata alma uyarısı!
                    if (prediction.DaysUntilNextPeriod == 2)
                    {
                        await emailService.SendEmailAsync(
                            conn.PartnerUser.Email,
                            "🍫 Tatlı Bir Hatırlatma: Çikolata Almayı Unutma!",
                            $"Merhaba {conn.PartnerUser.FirstName}, partnerin {conn.PrimaryUser.FirstName}'in adet dönemine 2 gün kaldı! Ona küçük bir çikolata ve ekstra sevgi ile sürpriz yapabilirsin ❤️"
                        );
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Background Reminder Service çalışırken bir hata oluştu.");
            }

            // Her 6 saatte bir çalıştır
            await Task.Delay(TimeSpan.FromHours(6), stoppingToken);
        }
    }
}
