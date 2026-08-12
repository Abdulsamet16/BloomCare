using BloomCare.Application.Features.Cycles.Commands;
using BloomCare.Application.Features.Moods.Commands;
using BloomCare.Application.Features.Symptoms.Commands;
using BloomCare.Application.Features.Water.Commands;
using BloomCare.Application.Interfaces;
using BloomCare.Domain.Enums;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BloomCare.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TrackingController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly ICurrentUserService _currentUserService;
    private readonly IApplicationDbContext _context;

    public TrackingController(IMediator mediator, ICurrentUserService currentUserService, IApplicationDbContext context)
    {
        _mediator = mediator;
        _currentUserService = currentUserService;
        _context = context;
    }

    [HttpPost("cycles")]
    public async Task<IActionResult> LogCycle([FromBody] LogCycleRequest request)
    {
        var id = await _mediator.Send(new LogCycleCommand(
            _currentUserService.UserId!,
            request.StartDate,
            request.EndDate,
            request.FlowIntensity,
            request.HasClots,
            request.HasSpotting,
            request.BloodColor ?? "Kırmızı",
            request.PainLevel,
            request.PainLocations ?? "",
            request.Notes,
            request.PhotoUrl
        ));

        return Ok(new { success = true, id });
    }

    [HttpGet("cycles/history")]
    public async Task<IActionResult> GetCycleHistory()
    {
        var logs = await _context.CycleLogs
            .Where(c => c.UserId == _currentUserService.UserId && !c.IsDeleted)
            .OrderByDescending(c => c.StartDate)
            .ToListAsync();

        return Ok(logs);
    }

    [HttpPost("symptoms")]
    public async Task<IActionResult> LogSymptoms([FromBody] LogSymptomRequest request)
    {
        var id = await _mediator.Send(new LogSymptomCommand(
            _currentUserService.UserId!,
            request.LogDate,
            request.Symptoms,
            request.PainLevel,
            request.PainLocations,
            request.Notes,
            request.PhotoUrl
        ));

        return Ok(new { success = true, id });
    }

    [HttpPost("moods")]
    public async Task<IActionResult> LogMood([FromBody] LogMoodRequest request)
    {
        var id = await _mediator.Send(new LogMoodCommand(
            _currentUserService.UserId!,
            request.LogDate,
            request.Mood,
            request.Intensity,
            request.Note
        ));

        return Ok(new { success = true, id });
    }

    [HttpPost("water")]
    public async Task<IActionResult> LogWater([FromBody] LogWaterRequest request)
    {
        var intake = await _mediator.Send(new LogWaterCommand(
            _currentUserService.UserId!,
            request.LogDate,
            request.IntakeMl,
            request.TargetMl
        ));

        return Ok(new { success = true, intakeMl = intake });
    }
}

public class LogCycleRequest
{
    public DateTime StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public FlowIntensity FlowIntensity { get; set; } = FlowIntensity.Medium;
    public bool HasClots { get; set; }
    public bool HasSpotting { get; set; }
    public string? BloodColor { get; set; }
    public int PainLevel { get; set; }
    public string? PainLocations { get; set; }
    public string? Notes { get; set; }
    public string? PhotoUrl { get; set; }
}

public class LogSymptomRequest
{
    public DateTime LogDate { get; set; } = DateTime.UtcNow.Date;
    public List<string> Symptoms { get; set; } = new();
    public int PainLevel { get; set; }
    public string? PainLocations { get; set; }
    public string? Notes { get; set; }
    public string? PhotoUrl { get; set; }
}

public class LogMoodRequest
{
    public DateTime LogDate { get; set; } = DateTime.UtcNow.Date;
    public MoodType Mood { get; set; } = MoodType.Normal;
    public int Intensity { get; set; } = 3;
    public string? Note { get; set; }
}

public class LogWaterRequest
{
    public DateTime LogDate { get; set; } = DateTime.UtcNow.Date;
    public int IntakeMl { get; set; }
    public int TargetMl { get; set; } = 2500;
}
