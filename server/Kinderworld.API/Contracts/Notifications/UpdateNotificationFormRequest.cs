using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace Kinderworld.API.Contracts.Notifications;

public class UpdateNotificationFormRequest
{
    [Required]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Type { get; set; } = "Notification";

    [Required]
    [MaxLength(3000)]
    public string Content { get; set; } = string.Empty;

    public DateOnly PublishedOn { get; set; } = DateOnly.FromDateTime(DateTime.UtcNow);

    public bool IsActive { get; set; } = true;

    public IFormFile? File { get; set; }
}
