using Kinderworld.Core.Entities;
using Kinderworld.Core.Interfaces;
using Kinderworld.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.Infrastructure.Repositories;

public class GalleryRepository : IGalleryRepository
{
    private readonly AppDbContext _dbContext;

    public GalleryRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<GalleryItem>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.GalleryItems
            .OrderByDescending(x => x.CreatedAtUtc)
            .AsNoTracking()
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<GalleryItem>> GetPagedAsync(string? category = null, int page = 1, int pageSize = 10, CancellationToken cancellationToken = default)
    {
        var query = _dbContext.GalleryItems.AsQueryable();

        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(x => x.Category == category);
        }

        return await query
            .OrderByDescending(x => x.CreatedAtUtc)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync(cancellationToken);
    }

    public Task<GalleryItem?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return _dbContext.GalleryItems.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task AddAsync(GalleryItem item, CancellationToken cancellationToken = default)
    {
        await _dbContext.GalleryItems.AddAsync(item, cancellationToken);
    }

    public void Update(GalleryItem item)
    {
        _dbContext.GalleryItems.Update(item);
    }

    public void Remove(GalleryItem item)
    {
        _dbContext.GalleryItems.Remove(item);
    }
}
