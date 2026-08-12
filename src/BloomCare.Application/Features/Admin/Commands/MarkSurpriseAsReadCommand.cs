using BloomCare.Application.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Features.Admin.Commands;

public record MarkSurpriseAsReadCommand(Guid MessageId, string UserId) : IRequest<bool>;

public class MarkSurpriseAsReadCommandHandler : IRequestHandler<MarkSurpriseAsReadCommand, bool>
{
    private readonly IApplicationDbContext _context;

    public MarkSurpriseAsReadCommandHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<bool> Handle(MarkSurpriseAsReadCommand request, CancellationToken cancellationToken)
    {
        var msg = await _context.SurpriseMessages
            .FirstOrDefaultAsync(s => s.Id == request.MessageId && s.TargetUserId == request.UserId, cancellationToken);

        if (msg == null) return false;

        msg.IsRead = true;
        msg.ReadAt = DateTime.UtcNow;

        await _context.SaveChangesAsync(cancellationToken);
        return true;
    }
}
