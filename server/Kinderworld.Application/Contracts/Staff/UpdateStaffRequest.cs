namespace Kinderworld.Application.Contracts.Staff;

public class UpdateStaffRequest
{
    public string FullName { get; set; } = string.Empty;
    public string Designation { get; set; } = string.Empty;
    public string? Bio { get; set; }
    public string? PhotoUrl { get; set; }
}
