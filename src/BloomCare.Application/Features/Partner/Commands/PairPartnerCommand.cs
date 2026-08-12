using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using BloomCare.Domain.Enums;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Features.Partner.Commands;

public record PairPartnerCommand(string UserId, string PartnerCode) : IRequest<bool>;

public class PairPartnerCommandHandler : IRequestHandler<PairPartnerCommand, bool>
{
    private readonly IApplicationDbContext _context;

    public PairPartnerCommandHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<bool> Handle(PairPartnerCommand request, CancellationToken cancellationToken)
    {
        var partnerUser = await _context.Users
            .FirstOrDefaultAsync(u => u.PartnerCode.ToUpper() == request.PartnerCode.Trim().ToUpper(), cancellationToken);

        if (partnerUser == null || partnerUser.Id == request.UserId)
        {
            throw new Exception("Geçersiz partner kodu veya kendi kodunuzu girdiniz.");
        }

        var existing = await _context.PartnerConnections
            .FirstOrDefaultAsync(p => (p.PrimaryUserId == request.UserId && p.PartnerUserId == partnerUser.Id) ||
                                      (p.PrimaryUserId == partnerUser.Id && p.PartnerUserId == request.UserId), cancellationToken);

        if (existing != null)
        {
            existing.IsApproved = true;
            existing.UpdatedAt = DateTime.UtcNow;
        }
        else
        {
            var conn = new PartnerConnection
            {
                PrimaryUserId = request.UserId,
                PartnerUserId = partnerUser.Id,
                IsApproved = true,
                PermissionLevel = PartnerPermissionLevel.BasicPhaseOnly,
                RemindPartnerChocolate = true
            };
            _context.PartnerConnections.Add(conn);
        }

        await _context.SaveChangesAsync(cancellationToken);
        return true;
    }
}
