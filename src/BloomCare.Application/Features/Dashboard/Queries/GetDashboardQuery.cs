using BloomCare.Application.DTOs;
using BloomCare.Application.Interfaces;
using BloomCare.Domain.Enums;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace BloomCare.Application.Features.Dashboard.Queries;

public record GetDashboardQuery(string UserId) : IRequest<DashboardSummaryDto>;

public class GetDashboardQueryHandler : IRequestHandler<GetDashboardQuery, DashboardSummaryDto>
{
    private readonly IApplicationDbContext _context;
    private readonly IPredictionEngine _predictionEngine;

    public GetDashboardQueryHandler(IApplicationDbContext context, IPredictionEngine predictionEngine)
    {
        _context = context;
        _predictionEngine = predictionEngine;
    }

    public async Task<DashboardSummaryDto> Handle(GetDashboardQuery request, CancellationToken cancellationToken)
    {
        DateTime today = DateTime.UtcNow.Date;

        // 1. Prediction calculation
        var userCycles = await _context.CycleLogs
            .Where(c => c.UserId == request.UserId && !c.IsDeleted)
            .OrderByDescending(c => c.StartDate)
            .ToListAsync(cancellationToken);

        var recentSymptoms = await _context.SymptomLogs
            .Where(s => s.UserId == request.UserId && !s.IsDeleted && s.LogDate >= today.AddDays(-7))
            .ToListAsync(cancellationToken);

        var prediction = _predictionEngine.CalculatePrediction(userCycles, recentSymptoms);

        // 2. Today's Mood
        var todayMoodLog = await _context.MoodLogs
            .Where(m => m.UserId == request.UserId && m.LogDate == today && !m.IsDeleted)
            .FirstOrDefaultAsync(cancellationToken);

        string? todayMoodStr = todayMoodLog != null ? GetMoodEmoji(todayMoodLog.Mood) + " " + todayMoodLog.Mood.ToString() : null;

        // 3. Today's Symptoms
        var todaySymptomLog = await _context.SymptomLogs
            .Where(s => s.UserId == request.UserId && s.LogDate == today && !s.IsDeleted)
            .FirstOrDefaultAsync(cancellationToken);

        var symptomsList = new List<string>();
        if (todaySymptomLog != null && !string.IsNullOrEmpty(todaySymptomLog.SymptomsJson))
        {
            try
            {
                symptomsList = JsonSerializer.Deserialize<List<string>>(todaySymptomLog.SymptomsJson) ?? new List<string>();
            }
            catch { }
        }

        // 4. Today's Water
        var todayWater = await _context.WaterLogs
            .Where(w => w.UserId == request.UserId && w.LogDate == today && !w.IsDeleted)
            .FirstOrDefaultAsync(cancellationToken);

        int waterIntake = todayWater?.IntakeMl ?? 0;
        int waterTarget = todayWater?.TargetMl ?? 2500;

        // 5. Today's Medications
        var activeMeds = await _context.Medications
            .Where(m => m.UserId == request.UserId && m.IsActive && !m.IsDeleted)
            .Include(m => m.Logs.Where(l => l.LogDate == today))
            .ToListAsync(cancellationToken);

        var medicationDtos = activeMeds.Select(m => new MedicationItemDto
        {
            Id = m.Id,
            Name = m.Name,
            Dosage = m.Dosage,
            ScheduledTime = m.ScheduledTime,
            IsTakenToday = m.Logs.Any(l => l.IsTaken)
        }).ToList();

        // 6. Check for pending surprise message for the user!
        var surprise = await _context.SurpriseMessages
            .Where(s => s.TargetUserId == request.UserId && !s.IsRead && !s.IsDeleted)
            .OrderByDescending(s => s.CreatedAt)
            .FirstOrDefaultAsync(cancellationToken);

        SurpriseMessageDto? surpriseDto = surprise != null ? new SurpriseMessageDto
        {
            Id = surprise.Id,
            SenderTitle = surprise.SenderTitle,
            MessageText = surprise.MessageText,
            IconEmoji = surprise.IconEmoji,
            CreatedAt = surprise.CreatedAt
        } : null;

        // 7. Partner status summary
        var partnerConn = await _context.PartnerConnections
            .Where(p => (p.PrimaryUserId == request.UserId || p.PartnerUserId == request.UserId) && p.IsApproved && !p.IsDeleted)
            .Include(p => p.PrimaryUser)
            .Include(p => p.PartnerUser)
            .FirstOrDefaultAsync(cancellationToken);

        PartnerSummaryDto? partnerSummary = null;
        if (partnerConn != null)
        {
            var isPrimary = partnerConn.PrimaryUserId == request.UserId;
            var partnerUser = isPrimary ? partnerConn.PartnerUser : partnerConn.PrimaryUser;
            partnerSummary = new PartnerSummaryDto
            {
                HasPartner = true,
                PartnerName = partnerUser != null ? $"{partnerUser.FirstName} {partnerUser.LastName}" : "Partner",
                StatusNote = isPrimary 
                    ? $"Partnerin {partnerUser?.FirstName} bağlandı 💕"
                    : $"Partnerin döngüsünün {prediction.CurrentCycleDay}. gününde ({prediction.PhaseDisplayName})",
                RemindChocolate = partnerConn.RemindPartnerChocolate
            };
        }

        return new DashboardSummaryDto
        {
            Prediction = prediction,
            TodayMood = todayMoodStr,
            TodaySymptoms = symptomsList,
            TodayWaterIntakeMl = waterIntake,
            TodayWaterTargetMl = waterTarget,
            TodayMedications = medicationDtos,
            PendingSurpriseMessage = surpriseDto,
            PartnerSummary = partnerSummary
        };
    }

    private static string GetMoodEmoji(MoodType mood) => mood switch
    {
        MoodType.Happy => "😀",
        MoodType.Normal => "🙂",
        MoodType.Sad => "😔",
        MoodType.Angry => "😡",
        MoodType.Sensitive => "😭",
        MoodType.Tired => "😴",
        MoodType.Anxious => "😰",
        MoodType.Energetic => "🤩",
        _ => "🙂"
    };
}
