namespace Kinderworld.API.DTOs.Notifications;

public class CreateNotificationRequest
{
    public string Title { get; set; } = string.Empty;
    public string Type { get; set; } = "Notification";
    public string Content { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public DateOnly PublishedOn { get; set; } = DateOnly.FromDateTime(DateTime.UtcNow);
    public bool IsActive { get; set; } = true;
}

