namespace BloomCare.Application.Interfaces;

public interface ICurrentUserService
{
    string? UserId { get; }
    string? Email { get; }
}

public interface IEmailService
{
    Task SendEmailAsync(string toEmail, string subject, string bodyHtml);
}

public interface IJwtTokenGenerator
{
    string GenerateToken(string userId, string email, string firstName, string lastName, IEnumerable<string> roles);
}
