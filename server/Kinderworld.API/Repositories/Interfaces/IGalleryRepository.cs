using Kinderworld.API.Models;
using Kinderworld.API.DTOs.Common;

namespace Kinderworld.API.Repositories.Interfaces;

public interface IGalleryRepository
{
    Task<PagedResult<GalleryItem>> GetPagedAsync(AdminListQuery query, string? category =null, CancellationToken cancellationToken = default);
    Task<List<GalleryItem>> GetAllAsync(string? category = null, CancellationToken cancellationToken = default);
    Task<GalleryItem?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(GalleryItem item, CancellationToken cancellationToken = default);
    void Update(GalleryItem item);
    void Remove(GalleryItem item);
}

