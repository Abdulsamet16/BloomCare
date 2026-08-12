using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using Microsoft.Extensions.Logging;

namespace BloomCare.Infrastructure.Services;

public class EmailService : IEmailService
{
    private readonly ILogger<EmailService> _logger;
    private readonly IApplicationDbContext _context;

    public EmailService(ILogger<EmailService> logger, IApplicationDbContext context)
    {
        _logger = logger;
        _context = context;
    }

    public async Task SendEmailAsync(string toEmail, string subject, string bodyHtml)
    {
        // Mock email dispatch & logging to EmailLog table for audit
        var formattedHtml = BuildStyledEmail(subject, bodyHtml);

        _logger.LogInformation("[EMAIL SENT] To: {To}, Subject: {Subject}", toEmail, subject);

        var log = new EmailLog
        {
            RecipientEmail = toEmail,
            Subject = subject,
            BodyHtml = formattedHtml,
            IsSent = true,
            SentAt = DateTime.UtcNow
        };

        _context.EmailLogs.Add(log);
        await _context.SaveChangesAsync();
    }

    private static string BuildStyledEmail(string title, string content)
    {
        return $@"
<!DOCTYPE html>
<html lang=""tr"">
<head>
    <meta charset=""UTF-8"">
    <meta name=""viewport"" content=""width=device-width, initial-scale=1.0"">
    <title>{title}</title>
    <style>
        body {{ font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #fff0f5; margin: 0; padding: 20px; color: #333; }}
        .email-container {{ max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 20px; padding: 30px; box-shadow: 0 10px 30px rgba(255, 105, 180, 0.15); border: 1px solid #ffe6ee; }}
        .header {{ text-align: center; border-bottom: 2px solid #ffe6ee; padding-bottom: 15px; margin-bottom: 25px; }}
        .header h1 {{ color: #ff537b; margin: 0; font-size: 26px; }}
        .header p {{ color: #888; font-size: 13px; margin-top: 5px; }}
        .content {{ font-size: 16px; line-height: 1.6; color: #444; }}
        .footer {{ text-align: center; margin-top: 30px; border-top: 1px solid #ffe6ee; padding-top: 15px; font-size: 12px; color: #aaa; }}
        .btn {{ display: inline-block; background: linear-gradient(135deg, #ff537b 0%, #ff8da1 100%); color: #fff; padding: 12px 25px; text-decoration: none; border-radius: 25px; font-weight: bold; margin-top: 15px; box-shadow: 0 4px 12px rgba(255, 83, 123, 0.3); }}
    </style>
</head>
<body>
    <div class=""email-container"">
        <div class=""header"">
            <h1>🌸 BloomCare</h1>
            <p>Kadın Sağlığı & Adet Takip Portalı</p>
        </div>
        <div class=""content"">
            <h2>{title}</h2>
            <p>{content}</p>
        </div>
        <div class=""footer"">
            <p>BloomCare Portalı - Sevgi ve Sağlıkla ❤️</p>
            <p>Bu e-posta otomatik olarak gönderilmiştir.</p>
        </div>
    </div>
</body>
</html>";
    }
}
