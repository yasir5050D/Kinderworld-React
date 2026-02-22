using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace Kinderworld.API.Contracts.Gallery;

public class UpdateGalleryFormRequest
{
    [Required]
    [MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string? Description { get; set; }

    [Required]
    [MaxLength(100)]
    public string Category { get; set; } = string.Empty;

    [Required]
    [MaxLength(30)]
    public string MediaType { get; set; } = "image";

    public IFormFile? File { get; set; }
}
