using BloomCare.Application.Features.Partner.Commands;
using BloomCare.Application.Interfaces;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BloomCare.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class PartnerController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly ICurrentUserService _currentUserService;

    public PartnerController(IMediator mediator, ICurrentUserService currentUserService)
    {
        _mediator = mediator;
        _currentUserService = currentUserService;
    }

    [HttpPost("pair")]
    public async Task<IActionResult> PairPartner([FromBody] PairPartnerRequest request)
    {
        var success = await _mediator.Send(new PairPartnerCommand(_currentUserService.UserId!, request.PartnerCode));
        return Ok(new { success, message = "Partner bağlantısı başarıyla kuruldu! 💕" });
    }
}

public class PairPartnerRequest
{
    public string PartnerCode { get; set; } = string.Empty;
}
