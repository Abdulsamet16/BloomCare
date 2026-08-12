using BloomCare.API.Middleware;
using BloomCare.API.Services;
using BloomCare.Application;
using BloomCare.Application.Interfaces;
using BloomCare.Domain.Entities;
using BloomCare.Infrastructure;
using BloomCare.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUserService, CurrentUserService>();

// Layer DI Registrations
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

// CORS Config
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline
app.UseMiddleware<ExceptionMiddleware>();

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("AllowAll");
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Database initialization and seeding
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        var context = services.GetRequiredService<ApplicationDbContext>();
        context.Database.EnsureCreated();

        var userManager = services.GetRequiredService<UserManager<ApplicationUser>>();
        var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();

        // Seed Roles
        if (!await roleManager.RoleExistsAsync("Admin"))
            await roleManager.CreateAsync(new IdentityRole("Admin"));
        if (!await roleManager.RoleExistsAsync("User"))
            await roleManager.CreateAsync(new IdentityRole("User"));

        // Seed Admin User
        var adminEmail = "admin@bloomcare.com";
        var adminUser = await userManager.FindByEmailAsync(adminEmail);
        if (adminUser == null)
        {
            adminUser = new ApplicationUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                FirstName = "Sistem",
                LastName = "Yöneticisi",
                PartnerCode = "ADMIN001"
            };
            await userManager.CreateAsync(adminUser, "Admin123!");
            await userManager.AddToRoleAsync(adminUser, "Admin");
        }

        // Seed Demo User
        var demoEmail = "sevgili@bloomcare.com";
        var demoUser = await userManager.FindByEmailAsync(demoEmail);
        if (demoUser == null)
        {
            demoUser = new ApplicationUser
            {
                UserName = demoEmail,
                Email = demoEmail,
                FirstName = "Zeynep",
                LastName = "Yılmaz",
                PartnerCode = "LOVE2026",
                BirthDate = new DateTime(1998, 5, 15),
                HeightCm = 168,
                WeightKg = 54,
                BloodType = "A Rh+"
            };
            await userManager.CreateAsync(demoUser, "123456");
            await userManager.AddToRoleAsync(demoUser, "User");

            // Seed Sample Cycles for Demo User
            DateTime now = DateTime.UtcNow.Date;
            context.CycleLogs.AddRange(
                new CycleLog { UserId = demoUser.Id, StartDate = now.AddDays(-22), EndDate = now.AddDays(-17), FlowIntensity = BloomCare.Domain.Enums.FlowIntensity.Medium, PainLevel = 4 },
                new CycleLog { UserId = demoUser.Id, StartDate = now.AddDays(-50), EndDate = now.AddDays(-45), FlowIntensity = BloomCare.Domain.Enums.FlowIntensity.Heavy, PainLevel = 6 },
                new CycleLog { UserId = demoUser.Id, StartDate = now.AddDays(-78), EndDate = now.AddDays(-73), FlowIntensity = BloomCare.Domain.Enums.FlowIntensity.Medium, PainLevel = 3 }
            );

            // Seed Initial Surprise Message for Demo User
            context.SurpriseMessages.Add(new SurpriseMessage
            {
                TargetUserId = demoUser.Id,
                SenderTitle = "Seni Çok Seven Partnerinden ❤️",
                MessageText = "Günün harika geçsin sevgilim! Seni her şeyden çok seviyorum, kendine bugün iyi bak! 🌸✨",
                IconEmoji = "💖",
                IsRead = false
            });

            await context.SaveChangesAsync();
        }
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "Veritabanı oluşturulurken hata oluştu.");
    }
}

app.Run();
