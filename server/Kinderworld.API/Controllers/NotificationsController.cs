using Kinderworld.API.Contracts.Notifications;
using Kinderworld.API.DTOs.Notifications;
using Kinderworld.API.DTOs.Common;
using Kinderworld.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Kinderworld.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin/notifications")]
public class NotificationsController : ControllerBase
{
    private readonly INotificationService _notificationService;
    private readonly IFileStorageService _fileStorageService;

    public NotificationsController(INotificationService notificationService, IFileStorageService fileStorageService)
    {
        _notificationService = notificationService;
        _fileStorageService = fileStorageService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] AdminListQuery query, CancellationToken cancellationToken)
    {
        var items = await _notificationService.GetPagedAsync(query, cancellationToken);
        return Ok(items);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        var item = await _notificationService.GetByIdAsync(id, cancellationToken);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromForm] CreateNotificationFormRequest request, CancellationToken cancellationToken)
    {
        string? imageUrl = null;
        if (request.File is not null)
        {
            imageUrl = await SaveUploadAsync(request.File, "notifications", cancellationToken);
        }

        try
        {
            var created = await _notificationService.CreateAsync(new CreateNotificationRequest
            {
                Title = request.Title,
                Type = request.Type,
                Content = request.Content,
                PublishedOn = request.PublishedOn,
                IsActive = request.IsActive,
                ImageUrl = imageUrl
            }, cancellationToken);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }
        catch (InvalidOperationException ex)
        {
            if (!string.IsNullOrWhiteSpace(imageUrl))
            {
                await _fileStorageService.DeleteFileAsync(imageUrl, cancellationToken);
            }

            return BadRequest(new { message = ex.Message });
        }
        catch
        {
            if (!string.IsNullOrWhiteSpace(imageUrl))
            {
                await _fileStorageService.DeleteFileAsync(imageUrl, cancellationToken);
            }

            throw;
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromForm] UpdateNotificationFormRequest request, CancellationToken cancellationToken)
    {
        string? imageUrl = null;
        if (request.File is not null)
        {
            imageUrl = await SaveUploadAsync(request.File, "notifications", cancellationToken);
        }

        try
        {
            var updated = await _notificationService.UpdateAsync(id, new UpdateNotificationRequest
            {
                Title = request.Title,
                Type = request.Type,
                Content = request.Content,
                PublishedOn = request.PublishedOn,
                IsActive = request.IsActive,
                ImageUrl = imageUrl
            }, cancellationToken);

            if (updated is null && !string.IsNullOrWhiteSpace(imageUrl))
            {
                await _fileStorageService.DeleteFileAsync(imageUrl, cancellationToken);
            }

            return updated is null ? NotFound() : Ok(updated);
        }
        catch (InvalidOperationException ex)
        {
            if (!string.IsNullOrWhiteSpace(imageUrl))
            {
                await _fileStorageService.DeleteFileAsync(imageUrl, cancellationToken);
            }

            return BadRequest(new { message = ex.Message });
        }
        catch
        {
            if (!string.IsNullOrWhiteSpace(imageUrl))
            {
                await _fileStorageService.DeleteFileAsync(imageUrl, cancellationToken);
            }

            throw;
        }
    }

    [HttpPost("{id:int}")]
    public Task<IActionResult> UpdateViaPost(int id, [FromForm] UpdateNotificationFormRequest request, CancellationToken cancellationToken)
    {
        return Update(id, request, cancellationToken);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        var deleted = await _notificationService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }

    private async Task<string> SaveUploadAsync(IFormFile file, string module, CancellationToken cancellationToken)
    {
        await using var stream = file.OpenReadStream();
        return await _fileStorageService.SaveFileAsync(stream, file.FileName, module, cancellationToken);
    }
}
