using Kinderworld.API.Models;

namespace Kinderworld.API.Repositories.Interfaces;

public interface IGalleryCategoryRepository
{
    Task<IReadOnlyList<GalleryCategory>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<GalleryCategory?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<bool> ExistsByNameAsync(string name, int? excludingId = null, CancellationToken cancellationToken = default);
    Task AddAsync(GalleryCategory item, CancellationToken cancellationToken = default);
    void Update(GalleryCategory item);
    void Remove(GalleryCategory item);
}
