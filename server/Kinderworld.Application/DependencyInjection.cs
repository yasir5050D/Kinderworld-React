using Kinderworld.Application.Interfaces;
using Kinderworld.Application.Services;
using Microsoft.Extensions.DependencyInjection;

namespace Kinderworld.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<IGalleryService, GalleryService>();
        services.AddScoped<IStaffService, StaffService>();
        services.AddScoped<INotificationService, NotificationService>();
        services.AddScoped<IAuthService, AuthService>();

        return services;
    }
}
