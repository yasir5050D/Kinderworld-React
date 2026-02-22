using Kinderworld.Core.Entities;

namespace Kinderworld.Core.Interfaces;

public interface IGalleryRepository
{
    Task<IReadOnlyList<GalleryItem>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<GalleryItem>> GetPagedAsync(string? category = null, int page = 1, int pageSize = 10, CancellationToken cancellationToken = default);
    Task<GalleryItem?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(GalleryItem item, CancellationToken cancellationToken = default);
    void Update(GalleryItem item);
    void Remove(GalleryItem item);
}
