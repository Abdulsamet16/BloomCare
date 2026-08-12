using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Features.Admin.Commands;

public record SendSurpriseMessageAdminCommand(
    string TargetUserId,
    string SenderTitle,
    string MessageText,
    string IconEmoji = "❤️"
) : IRequest<Guid>;

public class SendSurpriseMessageAdminCommandHandler : IRequestHandler<SendSurpriseMessageAdminCommand, Guid>
{
    private readonly IApplicationDbContext _context;

    public SendSurpriseMessageAdminCommandHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Handle(SendSurpriseMessageAdminCommand request, CancellationToken cancellationToken)
    {
        var targetUser = await _context.Users.FirstOrDefaultAsync(u => u.Id == request.TargetUserId, cancellationToken);
        if (targetUser == null)
        {
            throw new Exception("Hedef kullanıcı bulunamadı.");
        }

        var message = new SurpriseMessage
        {
            TargetUserId = request.TargetUserId,
            SenderTitle = string.IsNullOrWhiteSpace(request.SenderTitle) ? "Partnerinden Sürpriz Mesaj ❤️" : request.SenderTitle,
            MessageText = request.MessageText,
            IconEmoji = string.IsNullOrWhiteSpace(request.IconEmoji) ? "❤️" : request.IconEmoji,
            IsRead = false
        };

        _context.SurpriseMessages.Add(message);
        await _context.SaveChangesAsync(cancellationToken);

        return message.Id;
    }
}
