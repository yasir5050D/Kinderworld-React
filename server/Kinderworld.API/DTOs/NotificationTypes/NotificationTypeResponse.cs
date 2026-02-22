namespace Kinderworld.API.DTOs.NotificationTypes;

public class NotificationTypeResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public DateTime CreatedAtUtc { get; set; }
    public DateTime UpdatedAtUtc { get; set; }
}
