using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Features.Water.Commands;

public record LogWaterCommand(
    string UserId,
    DateTime LogDate,
    int IntakeMl,
    int TargetMl = 2500
) : IRequest<int>;

public class LogWaterCommandHandler : IRequestHandler<LogWaterCommand, int>
{
    private readonly IApplicationDbContext _context;

    public LogWaterCommandHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<int> Handle(LogWaterCommand request, CancellationToken cancellationToken)
    {
        DateTime date = request.LogDate.Date;
        var existing = await _context.WaterLogs
            .FirstOrDefaultAsync(w => w.UserId == request.UserId && w.LogDate == date && !w.IsDeleted, cancellationToken);

        if (existing != null)
        {
            existing.IntakeMl = request.IntakeMl;
            existing.TargetMl = request.TargetMl;
            existing.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync(cancellationToken);
            return existing.IntakeMl;
        }

        var log = new WaterLog
        {
            UserId = request.UserId,
            LogDate = date,
            IntakeMl = request.IntakeMl,
            TargetMl = request.TargetMl
        };

        _context.WaterLogs.Add(log);
        await _context.SaveChangesAsync(cancellationToken);

        return log.IntakeMl;
    }
}
