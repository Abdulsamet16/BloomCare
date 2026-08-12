using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace BloomCare.Application.Features.Symptoms.Commands;

public record LogSymptomCommand(
    string UserId,
    DateTime LogDate,
    List<string> Symptoms,
    int PainLevel,
    string? PainLocations,
    string? Notes,
    string? PhotoUrl
) : IRequest<Guid>;

public class LogSymptomCommandHandler : IRequestHandler<LogSymptomCommand, Guid>
{
    private readonly IApplicationDbContext _context;

    public LogSymptomCommandHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Handle(LogSymptomCommand request, CancellationToken cancellationToken)
    {
        DateTime date = request.LogDate.Date;
        var existing = await _context.SymptomLogs
            .FirstOrDefaultAsync(s => s.UserId == request.UserId && s.LogDate == date && !s.IsDeleted, cancellationToken);

        string json = JsonSerializer.Serialize(request.Symptoms ?? new());

        if (existing != null)
        {
            existing.SymptomsJson = json;
            existing.PainLevel = request.PainLevel;
            existing.PainLocations = request.PainLocations;
            existing.Notes = request.Notes;
            existing.PhotoUrl = request.PhotoUrl;
            existing.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync(cancellationToken);
            return existing.Id;
        }

        var log = new DailySymptomLog
        {
            UserId = request.UserId,
            LogDate = date,
            SymptomsJson = json,
            PainLevel = request.PainLevel,
            PainLocations = request.PainLocations,
            Notes = request.Notes,
            PhotoUrl = request.PhotoUrl
        };

        _context.SymptomLogs.Add(log);
        await _context.SaveChangesAsync(cancellationToken);

        return log.Id;
    }
}
