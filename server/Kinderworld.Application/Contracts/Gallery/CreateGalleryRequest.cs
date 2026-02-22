namespace Kinderworld.Application.Contracts.Gallery;

public class CreateGalleryRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Category { get; set; } = string.Empty;
    public string MediaType { get; set; } = "image";
    public string MediaUrl { get; set; } = string.Empty;
}
