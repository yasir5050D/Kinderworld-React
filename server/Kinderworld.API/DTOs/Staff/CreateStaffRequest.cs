namespace Kinderworld.API.DTOs.Staff;

public class CreateStaffRequest
{
    public string FullName { get; set; } = string.Empty;
    public string Designation { get; set; } = string.Empty;
    public string? Bio { get; set; }
    public string PhotoUrl { get; set; } = string.Empty;
}

