using BloomCare.Application.Features.Admin.Commands;
using BloomCare.Application.Features.Admin.Queries;
using BloomCare.Application.Interfaces;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class AdminController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly IApplicationDbContext _context;

    public AdminController(IMediator mediator, IApplicationDbContext context)
    {
        _mediator = mediator;
        _context = context;
    }

    [HttpGet("users")]
    public async Task<IActionResult> GetUsers()
    {
        var users = await _mediator.Send(new GetAdminUsersQuery());
        return Ok(users);
    }

    [HttpPost("surprise-message")]
    public async Task<IActionResult> SendSurpriseMessage([FromBody] SendSurpriseMessageAdminCommand command)
    {
        var id = await _mediator.Send(command);
        return Ok(new { success = true, id, message = "Sürpriz mesaj başarıyla kaydedildi! Kullanıcı giriş yaptığında gösterilecek." });
    }

    [HttpGet("email-logs")]
    public async Task<IActionResult> GetEmailLogs()
    {
        var logs = await _context.EmailLogs
            .OrderByDescending(e => e.SentAt)
            .Take(100)
            .ToListAsync();

        return Ok(logs);
    }
}
