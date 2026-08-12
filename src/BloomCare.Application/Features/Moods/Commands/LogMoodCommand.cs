using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using BloomCare.Domain.Enums;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Features.Moods.Commands;

public record LogMoodCommand(
    string UserId,
    DateTime LogDate,
    MoodType Mood,
    int Intensity,
    string? Note
) : IRequest<Guid>;

public class LogMoodCommandHandler : IRequestHandler<LogMoodCommand, Guid>
{
    private readonly IApplicationDbContext _context;

    public LogMoodCommandHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Handle(LogMoodCommand request, CancellationToken cancellationToken)
    {
        DateTime date = request.LogDate.Date;
        var existing = await _context.MoodLogs
            .FirstOrDefaultAsync(m => m.UserId == request.UserId && m.LogDate == date && !m.IsDeleted, cancellationToken);

        if (existing != null)
        {
            existing.Mood = request.Mood;
            existing.Intensity = request.Intensity;
            existing.Note = request.Note;
            existing.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync(cancellationToken);
            return existing.Id;
        }

        var log = new DailyMoodLog
        {
            UserId = request.UserId,
            LogDate = date,
            Mood = request.Mood,
            Intensity = request.Intensity,
            Note = request.Note
        };

        _context.MoodLogs.Add(log);
        await _context.SaveChangesAsync(cancellationToken);

        return log.Id;
    }
}
