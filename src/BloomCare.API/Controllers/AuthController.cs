using BloomCare.Application.DTOs;
using BloomCare.Application.Features.Auth.Commands;
using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace BloomCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IMediator _mediator;
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ICurrentUserService _currentUserService;

    public AuthController(IMediator mediator, UserManager<ApplicationUser> userManager, ICurrentUserService currentUserService)
    {
        _mediator = mediator;
        _userManager = userManager;
        _currentUserService = currentUserService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        var response = await _mediator.Send(new RegisterUserCommand(request.Email, request.Password, request.FirstName, request.LastName));
        return Ok(response);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var response = await _mediator.Send(new LoginUserCommand(request.Email, request.Password));
        return Ok(response);
    }

    [Authorize]
    [HttpGet("profile")]
    public async Task<IActionResult> GetProfile()
    {
        var user = await _userManager.FindByIdAsync(_currentUserService.UserId!);
        if (user == null) return NotFound();

        return Ok(new
        {
            user.Id,
            user.Email,
            user.FirstName,
            user.LastName,
            user.BirthDate,
            user.HeightCm,
            user.WeightKg,
            user.BloodType,
            user.Allergies,
            user.ActiveMedicationsSummary,
            user.PhotoUrl,
            user.PartnerCode
        });
    }

    [Authorize]
    [HttpPut("profile")]
    public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileRequest request)
    {
        var user = await _userManager.FindByIdAsync(_currentUserService.UserId!);
        if (user == null) return NotFound();

        user.FirstName = request.FirstName;
        user.LastName = request.LastName;
        user.BirthDate = request.BirthDate;
        user.HeightCm = request.HeightCm;
        user.WeightKg = request.WeightKg;
        user.BloodType = request.BloodType;
        user.Allergies = request.Allergies;
        user.ActiveMedicationsSummary = request.ActiveMedicationsSummary;
        user.PhotoUrl = request.PhotoUrl;

        await _userManager.UpdateAsync(user);
        return Ok(new { success = true, message = "Profil başarıyla güncellendi." });
    }
}
