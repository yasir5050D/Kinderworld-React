using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace Kinderworld.API.Contracts.Staff;

public class CreateStaffFormRequest
{
    [Required]
    [MaxLength(200)]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    public string Designation { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string? Bio { get; set; }

    [Required]
    public IFormFile Photo { get; set; } = default!;
}
