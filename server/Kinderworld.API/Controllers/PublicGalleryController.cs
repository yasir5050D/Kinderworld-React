using Kinderworld.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Kinderworld.API.Controllers;

[ApiController]
[Route("api/gallery")]
[AllowAnonymous]
public class PublicGalleryController : ControllerBase
{
    private readonly IGalleryService _galleryService;

    public PublicGalleryController(IGalleryService galleryService)
    {
        _galleryService = galleryService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(string? category = null, CancellationToken cancellationToken = default)
    {
        var items = await _galleryService.GetAllAsync(category, cancellationToken);
        return Ok(items);
    }
}
