//using Kinderworld.API.Contracts.Gallery;
//using Kinderworld.API.DTOs.Common;
//using Kinderworld.API.DTOs.Gallery;
//using Kinderworld.API.Services.Interfaces;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;

//namespace Kinderworld.API.Controllers;

//[ApiController]
//[Authorize(Roles = "Admin")]
//[Route("api/admin/gallery")]
//public class GalleryController : ControllerBase
//{
//    private readonly IGalleryService _galleryService;
//    private readonly IFileStorageService _fileStorageService;

//    public GalleryController(IGalleryService galleryService, IFileStorageService fileStorageService)
//    {
//        _galleryService = galleryService;
//        _fileStorageService = fileStorageService;
//    }

//    [HttpGet]
//    public async Task<IActionResult> GetAll([FromQuery] AdminListQuery query, string? category=null, CancellationToken cancellationToken)
//    {
//        var items = await _galleryService.GetPagedAsync(query,category, cancellationToken);
//        return Ok(items);
//    }

//    [HttpGet("{id:int}")]
//    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
//    {
//        var item = await _galleryService.GetByIdAsync(id, cancellationToken);
//        return item is null ? NotFound() : Ok(item);
//    }

//    [HttpPost]
//    public async Task<IActionResult> Create([FromForm] CreateGalleryFormRequest request, CancellationToken cancellationToken)
//    {
//        var mediaUrl = await SaveUploadAsync(request.File, "gallery", cancellationToken);
//        try
//        {
//            var created = await _galleryService.CreateAsync(new CreateGalleryRequest
//            {
//                Title = request.Title,
//                Description = request.Description,
//                Category = request.Category,
//                MediaType = request.MediaType,
//                MediaUrl = mediaUrl
//            }, cancellationToken);

//            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
//        }
//        catch
//        {
//            await _fileStorageService.DeleteFileAsync(mediaUrl, cancellationToken);
//            throw;
//        }
//    }

//    [HttpPut("{id:int}")]
//    public async Task<IActionResult> Update(int id, [FromForm] UpdateGalleryFormRequest request, CancellationToken cancellationToken)
//    {
//        string? mediaUrl = null;
//        if (request.File is not null)
//        {
//            mediaUrl = await SaveUploadAsync(request.File, "gallery", cancellationToken);
//        }

//        var updated = await _galleryService.UpdateAsync(id, new UpdateGalleryRequest
//        {
//            Title = request.Title,
//            Description = request.Description,
//            Category = request.Category,
//            MediaType = request.MediaType,
//            MediaUrl = mediaUrl
//        }, cancellationToken);

//        if (updated is null)
//        {
//            if (!string.IsNullOrWhiteSpace(mediaUrl))
//            {
//                await _fileStorageService.DeleteFileAsync(mediaUrl, cancellationToken);
//            }

//            return NotFound();
//        }

//        return Ok(updated);
//    }

//    [HttpPost("{id:int}")]
//    public Task<IActionResult> UpdateViaPost(int id, [FromForm] UpdateGalleryFormRequest request, CancellationToken cancellationToken)
//    {
//        return Update(id, request, cancellationToken);
//    }

//    [HttpDelete("{id:int}")]
//    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
//    {
//        var deleted = await _galleryService.DeleteAsync(id, cancellationToken);
//        return deleted ? NoContent() : NotFound();
//    }

//    private async Task<string> SaveUploadAsync(IFormFile file, string module, CancellationToken cancellationToken)
//    {
//        await using var stream = file.OpenReadStream();
//        return await _fileStorageService.SaveFileAsync(stream, file.FileName, module, cancellationToken);
//    }
//}
using Kinderworld.API.Contracts.Gallery;
using Kinderworld.API.DTOs.Common;
using Kinderworld.API.DTOs.Gallery;
using Kinderworld.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/admin/gallery")]
public class GalleryController : ControllerBase
{
    private readonly IGalleryService _galleryService;
    private readonly IFileStorageService _fileStorageService;

    public GalleryController(IGalleryService galleryService, IFileStorageService fileStorageService)
    {
        _galleryService = galleryService;
        _fileStorageService = fileStorageService;
    }

    // Public endpoint
    [HttpGet]
    [AllowAnonymous]  // optional, since controller has no [Authorize]
    public async Task<IActionResult> GetAll([FromQuery] AdminListQuery query, string? category = null, CancellationToken cancellationToken = default)
    {
        var items = await _galleryService.GetPagedAsync(query, category, cancellationToken);
        return Ok(items);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]  // optional if you want public access
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        var item = await _galleryService.GetByIdAsync(id, cancellationToken);
        return item is null ? NotFound() : Ok(item);
    }

    // Protected endpoints
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromForm] CreateGalleryFormRequest request, CancellationToken cancellationToken)
    {
        var mediaUrl = await SaveUploadAsync(request.File, "gallery", cancellationToken);
        try
        {
            var created = await _galleryService.CreateAsync(new CreateGalleryRequest
            {
                Title = request.Title,
                Description = request.Description,
                Category = request.Category,
                MediaType = request.MediaType,
                MediaUrl = mediaUrl
            }, cancellationToken);

            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }
        catch
        {
            await _fileStorageService.DeleteFileAsync(mediaUrl, cancellationToken);
            throw;
        }
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromForm] UpdateGalleryFormRequest request, CancellationToken cancellationToken)
    {
        string? mediaUrl = null;
        if (request.File is not null)
        {
            mediaUrl = await SaveUploadAsync(request.File, "gallery", cancellationToken);
        }

        var updated = await _galleryService.UpdateAsync(id, new UpdateGalleryRequest
        {
            Title = request.Title,
            Description = request.Description,
            Category = request.Category,
            MediaType = request.MediaType,
            MediaUrl = mediaUrl
        }, cancellationToken);

        if (updated is null)
        {
            if (!string.IsNullOrWhiteSpace(mediaUrl))
            {
                await _fileStorageService.DeleteFileAsync(mediaUrl, cancellationToken);
            }

            return NotFound();
        }

        return Ok(updated);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        var deleted = await _galleryService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }

    private async Task<string> SaveUploadAsync(IFormFile file, string module, CancellationToken cancellationToken)
    {
        await using var stream = file.OpenReadStream();
        return await _fileStorageService.SaveFileAsync(stream, file.FileName, module, cancellationToken);
    }
}
