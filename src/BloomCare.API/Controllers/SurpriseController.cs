using BloomCare.Application.Features.Admin.Commands;
using BloomCare.Application.Interfaces;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BloomCare.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class SurpriseController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly ICurrentUserService _currentUserService;

    public SurpriseController(IMediator mediator, ICurrentUserService currentUserService)
    {
        _mediator = mediator;
        _currentUserService = currentUserService;
    }

    [HttpPost("read/{id}")]
    public async Task<IActionResult> MarkAsRead(Guid id)
    {
        var userId = _currentUserService.UserId;
        if (string.IsNullOrEmpty(userId)) return Unauthorized();

        var success = await _mediator.Send(new MarkSurpriseAsReadCommand(id, userId));
        return Ok(new { success });
    }
}
