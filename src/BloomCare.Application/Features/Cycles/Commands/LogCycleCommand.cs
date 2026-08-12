using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using BloomCare.Domain.Enums;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Features.Cycles.Commands;

public record LogCycleCommand(
    string UserId,
    DateTime StartDate,
    DateTime? EndDate,
    FlowIntensity FlowIntensity,
    bool HasClots,
    bool HasSpotting,
    string BloodColor,
    int PainLevel,
    string PainLocations,
    string? Notes,
    string? PhotoUrl
) : IRequest<Guid>;

public class LogCycleCommandHandler : IRequestHandler<LogCycleCommand, Guid>
{
    private readonly IApplicationDbContext _context;

    public LogCycleCommandHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Handle(LogCycleCommand request, CancellationToken cancellationToken)
    {
        var existingOnDate = await _context.CycleLogs
            .FirstOrDefaultAsync(c => c.UserId == request.UserId && c.StartDate.Date == request.StartDate.Date && !c.IsDeleted, cancellationToken);

        if (existingOnDate != null)
        {
            existingOnDate.EndDate = request.EndDate;
            existingOnDate.FlowIntensity = request.FlowIntensity;
            existingOnDate.HasClots = request.HasClots;
            existingOnDate.HasSpotting = request.HasSpotting;
            existingOnDate.BloodColor = request.BloodColor;
            existingOnDate.PainLevel = request.PainLevel;
            existingOnDate.PainLocations = request.PainLocations;
            existingOnDate.Notes = request.Notes;
            existingOnDate.PhotoUrl = request.PhotoUrl;
            existingOnDate.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync(cancellationToken);
            return existingOnDate.Id;
        }

        var cycleLog = new CycleLog
        {
            UserId = request.UserId,
            StartDate = request.StartDate.Date,
            EndDate = request.EndDate?.Date,
            FlowIntensity = request.FlowIntensity,
            HasClots = request.HasClots,
            HasSpotting = request.HasSpotting,
            BloodColor = request.BloodColor,
            PainLevel = request.PainLevel,
            PainLocations = request.PainLocations,
            Notes = request.Notes,
            PhotoUrl = request.PhotoUrl
        };

        _context.CycleLogs.Add(cycleLog);
        await _context.SaveChangesAsync(cancellationToken);

        return cycleLog.Id;
    }
}
