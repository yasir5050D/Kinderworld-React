using Kinderworld.Application.Contracts.Gallery;

namespace Kinderworld.Application.Interfaces;

public interface IGalleryService
{
    Task<IReadOnlyList<GalleryResponse>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<GalleryResponse>> GetPagedAsync(string? category = null, int page = 1, int pageSize = 10, CancellationToken cancellationToken = default);
    Task<GalleryResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<GalleryResponse> CreateAsync(CreateGalleryRequest request, CancellationToken cancellationToken = default);
    Task<GalleryResponse?> UpdateAsync(int id, UpdateGalleryRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
