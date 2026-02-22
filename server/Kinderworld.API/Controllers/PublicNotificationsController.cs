using Kinderworld.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Kinderworld.API.Controllers;

[ApiController]
[Route("api/notifications")]
[AllowAnonymous]
public class PublicNotificationsController : ControllerBase
{
    private readonly INotificationService _notificationService;

    public PublicNotificationsController(INotificationService notificationService)
    {
        _notificationService = notificationService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        // Fetch all active notifications for the public home screen
        // In a real scenario, we might want to wrap this in a public response DTO or limit fields
        var notifications = await _notificationService.GetPagedAsync(new DTOs.Common.AdminListQuery 
        { 
            PageSize = 20
        }, cancellationToken);

        // Filter for active ones and sort by date descending
        var activeNotifications = notifications.Items
            .Where(n => n.IsActive)
            .OrderByDescending(n => n.PublishedOn)
            .ToList();

        return Ok(activeNotifications);
    }
}
