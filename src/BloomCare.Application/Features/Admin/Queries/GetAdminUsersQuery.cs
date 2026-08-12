using BloomCare.Application.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.Application.Features.Admin.Queries;

public class AdminUserDto
{
    public string Id { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string PartnerCode { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

public record GetAdminUsersQuery : IRequest<List<AdminUserDto>>;

public class GetAdminUsersQueryHandler : IRequestHandler<GetAdminUsersQuery, List<AdminUserDto>>
{
    private readonly IApplicationDbContext _context;

    public GetAdminUsersQueryHandler(IApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<AdminUserDto>> Handle(GetAdminUsersQuery request, CancellationToken cancellationToken)
    {
        return await _context.Users
            .OrderByDescending(u => u.CreatedAt)
            .Select(u => new AdminUserDto
            {
                Id = u.Id,
                Email = u.Email ?? string.Empty,
                FirstName = u.FirstName,
                LastName = u.LastName,
                PartnerCode = u.PartnerCode,
                CreatedAt = u.CreatedAt
            })
            .ToListAsync(cancellationToken);
    }
}
