using Kinderworld.API.Contracts.Staff;
using Kinderworld.API.DTOs.Common;
using Kinderworld.API.DTOs.Staff;
using Kinderworld.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Kinderworld.API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin/teachers")]
public class TeachersController : ControllerBase
{
    private readonly IStaffService _staffService;
    private readonly IFileStorageService _fileStorageService;

    public TeachersController(IStaffService staffService, IFileStorageService fileStorageService)
    {
        _staffService = staffService;
        _fileStorageService = fileStorageService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] AdminListQuery query, CancellationToken cancellationToken)
    {
        var items = await _staffService.GetPagedAsync(query, cancellationToken);
        return Ok(items);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken)
    {
        var item = await _staffService.GetByIdAsync(id, cancellationToken);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromForm] CreateStaffFormRequest request, CancellationToken cancellationToken)
    {
        var photoUrl = await SaveUploadAsync(request.Photo, "staff", cancellationToken);
        try
        {
            var created = await _staffService.CreateAsync(new CreateStaffRequest
            {
                FullName = request.FullName,
                Designation = request.Designation,
                Bio = request.Bio,
                PhotoUrl = photoUrl
            }, cancellationToken);

            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }
        catch
        {
            await _fileStorageService.DeleteFileAsync(photoUrl, cancellationToken);
            throw;
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromForm] UpdateStaffFormRequest request, CancellationToken cancellationToken)
    {
        string? photoUrl = null;
        if (request.Photo is not null)
        {
            photoUrl = await SaveUploadAsync(request.Photo, "staff", cancellationToken);
        }

        var updated = await _staffService.UpdateAsync(id, new UpdateStaffRequest
        {
            FullName = request.FullName,
            Designation = request.Designation,
            Bio = request.Bio,
            PhotoUrl = photoUrl
        }, cancellationToken);

        if (updated is null)
        {
            if (!string.IsNullOrWhiteSpace(photoUrl))
            {
                await _fileStorageService.DeleteFileAsync(photoUrl, cancellationToken);
            }

            return NotFound();
        }

        return Ok(updated);
    }

    [HttpPost("{id:int}")]
    public Task<IActionResult> UpdateViaPost(int id, [FromForm] UpdateStaffFormRequest request, CancellationToken cancellationToken)
    {
        return Update(id, request, cancellationToken);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        var deleted = await _staffService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }

    private async Task<string> SaveUploadAsync(IFormFile file, string module, CancellationToken cancellationToken)
    {
        await using var stream = file.OpenReadStream();
        return await _fileStorageService.SaveFileAsync(stream, file.FileName, module, cancellationToken);
    }
}
