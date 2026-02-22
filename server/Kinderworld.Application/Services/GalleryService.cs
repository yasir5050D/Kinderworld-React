using Kinderworld.Application.Contracts.Gallery;
using Kinderworld.Application.Interfaces;
using Kinderworld.Core.Entities;
using Kinderworld.Core.Interfaces;

namespace Kinderworld.Application.Services;

public class GalleryService : IGalleryService
{
    private readonly IGalleryRepository _galleryRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;

    public GalleryService(
        IGalleryRepository galleryRepository,
        IUnitOfWork unitOfWork,
        IFileStorageService fileStorageService)
    {
        _galleryRepository = galleryRepository;
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
    }

    public async Task<IReadOnlyList<GalleryResponse>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var items = await _galleryRepository.GetAllAsync(cancellationToken);
        return items.Select(Map).ToList();
    }

    public async Task<IReadOnlyList<GalleryResponse>> GetPagedAsync(string? category = null, int page = 1, int pageSize = 10, CancellationToken cancellationToken = default)
    {
        var items = await _galleryRepository.GetPagedAsync(category, page, pageSize, cancellationToken);
        return items.Select(Map).ToList();
    }

    public async Task<GalleryResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var item = await _galleryRepository.GetByIdAsync(id, cancellationToken);
        return item is null ? null : Map(item);
    }

    public async Task<GalleryResponse> CreateAsync(CreateGalleryRequest request, CancellationToken cancellationToken = default)
    {
        var entity = new GalleryItem
        {
            Title = request.Title.Trim(),
            Description = request.Description?.Trim(),
            Category = request.Category.Trim(),
            MediaType = request.MediaType.Trim().ToLowerInvariant(),
            MediaUrl = request.MediaUrl
        };

        await _galleryRepository.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Map(entity);
    }

    public async Task<GalleryResponse?> UpdateAsync(int id, UpdateGalleryRequest request, CancellationToken cancellationToken = default)
    {
        var entity = await _galleryRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(request.MediaUrl) && !string.Equals(entity.MediaUrl, request.MediaUrl, StringComparison.OrdinalIgnoreCase))
        {
            await _fileStorageService.DeleteFileAsync(entity.MediaUrl, cancellationToken);
            entity.MediaUrl = request.MediaUrl;
        }

        entity.Title = request.Title.Trim();
        entity.Description = request.Description?.Trim();
        entity.Category = request.Category.Trim();
        entity.MediaType = request.MediaType.Trim().ToLowerInvariant();
        entity.UpdatedAtUtc = DateTime.UtcNow;

        _galleryRepository.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Map(entity);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _galleryRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return false;
        }

        _galleryRepository.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        await _fileStorageService.DeleteFileAsync(entity.MediaUrl, cancellationToken);
        return true;
    }

    private static GalleryResponse Map(GalleryItem item) => new()
    {
        Id = item.Id,
        Title = item.Title,
        Description = item.Description,
        Category = item.Category,
        MediaType = item.MediaType,
        MediaUrl = item.MediaUrl,
        CreatedAtUtc = item.CreatedAtUtc,
        UpdatedAtUtc = item.UpdatedAtUtc
    };
}
