using Kinderworld.API.DTOs.Gallery;
using Kinderworld.API.DTOs.Common;

namespace Kinderworld.API.Services.Interfaces;

public interface IGalleryService
{
    Task<PagedResult<GalleryResponse>> GetPagedAsync(AdminListQuery query, string? category = null, CancellationToken cancellationToken = default);
    Task<List<GalleryResponse>> GetAllAsync(string? category = null, CancellationToken cancellationToken = default);
    Task<GalleryResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<GalleryResponse> CreateAsync(CreateGalleryRequest request, CancellationToken cancellationToken = default);
    Task<GalleryResponse?> UpdateAsync(int id, UpdateGalleryRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}

