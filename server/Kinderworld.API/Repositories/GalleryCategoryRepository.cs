using Kinderworld.API.Data;
using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.API.Repositories;

public class GalleryCategoryRepository : IGalleryCategoryRepository
{
    private readonly AppDbContext _dbContext;

    public GalleryCategoryRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<GalleryCategory>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.GalleryCategories
            .OrderBy(item => item.Name)
            .AsNoTracking()
            .ToListAsync(cancellationToken);
    }

    public Task<GalleryCategory?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return _dbContext.GalleryCategories.FirstOrDefaultAsync(item => item.Id == id, cancellationToken);
    }

    public Task<bool> ExistsByNameAsync(string name, int? excludingId = null, CancellationToken cancellationToken = default)
    {
        var normalized = name.Trim();
        return _dbContext.GalleryCategories.AnyAsync(
            item => item.Name == normalized && (!excludingId.HasValue || item.Id != excludingId.Value),
            cancellationToken);
    }

    public async Task AddAsync(GalleryCategory item, CancellationToken cancellationToken = default)
    {
        await _dbContext.GalleryCategories.AddAsync(item, cancellationToken);
    }

    public void Update(GalleryCategory item)
    {
        _dbContext.GalleryCategories.Update(item);
    }

    public void Remove(GalleryCategory item)
    {
        _dbContext.GalleryCategories.Remove(item);
    }
}
