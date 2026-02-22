using Kinderworld.API.Services.Interfaces;
using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Kinderworld.API.Data;

public static class AppDbSeeder
{
    public static async Task SeedMasterDataAsync(IServiceProvider serviceProvider, CancellationToken cancellationToken = default)
    {
        using var scope = serviceProvider.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        if (!await dbContext.NotificationTypes.AnyAsync(cancellationToken))
        {
            dbContext.NotificationTypes.AddRange(
                new NotificationType { Name = "Announcements" },
                new NotificationType { Name = "Activity" },
                new NotificationType { Name = "Notification" });
        }

        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public static async Task SeedAdminUserAsync(IServiceProvider serviceProvider, CancellationToken cancellationToken = default)
    {
        using var scope = serviceProvider.CreateScope();
        var adminRepo = scope.ServiceProvider.GetRequiredService<IAdminUserRepository>();
        var unitOfWork = scope.ServiceProvider.GetRequiredService<IUnitOfWork>();
        var passwordHasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher>();
        var configuration = scope.ServiceProvider.GetRequiredService<IConfiguration>();

        var hasAny = await adminRepo.HasAnyAsync(cancellationToken);
        if (hasAny)
        {
            return;
        }

        var username = configuration["SeedAdmin:Username"] ?? "admin@kinderworld.in";
        var password = configuration["SeedAdmin:Password"] ?? "Admin@123";
        var fullName = configuration["SeedAdmin:FullName"] ?? "System Admin";

        var admin = new AdminUser
        {
            Username = username.Trim(),
            FullName = fullName.Trim(),
            PasswordHash = passwordHasher.Hash(password),
            IsActive = true
        };

        await adminRepo.AddAsync(admin, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }
}

