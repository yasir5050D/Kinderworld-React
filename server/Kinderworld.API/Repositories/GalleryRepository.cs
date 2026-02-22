using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Kinderworld.API.Data;
using Kinderworld.API.DTOs.Common;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.API.Repositories;

public class GalleryRepository : IGalleryRepository
{
    private readonly AppDbContext _dbContext;

    public GalleryRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<List<GalleryItem>> GetAllAsync(string? category = null, CancellationToken cancellationToken = default)
    {
        var query = _dbContext.GalleryItems.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(x => x.Category == category);
        }

        return await query
            .OrderByDescending(x => x.CreatedAtUtc)
            .ToListAsync(cancellationToken);
    }

    public async Task<PagedResult<GalleryItem>> GetPagedAsync(AdminListQuery query, string? category = null, CancellationToken cancellationToken = default)
    {
        var page = query.Page <= 0 ? 1 : query.Page;
        var pageSize = query.PageSize <= 0 ? 10 : Math.Min(query.PageSize, 100);
        var startDateUtc = query.StartDate?.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
        var endDateExclusiveUtc = query.EndDate?.AddDays(1).ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
        var term = query.SearchTerm?.Trim();

        var itemsQuery = _dbContext.GalleryItems.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(term))
        {
            var pattern = $"%{term}%";
            itemsQuery = itemsQuery.Where(item =>
                EF.Functions.Like(item.Title, pattern) ||
                (item.Description != null && EF.Functions.Like(item.Description, pattern)) ||
                EF.Functions.Like(item.Category, pattern) ||
                EF.Functions.Like(item.MediaType, pattern));
        }

        if (startDateUtc.HasValue)
        {
            itemsQuery = itemsQuery.Where(item => item.CreatedAtUtc >= startDateUtc.Value);
        }

        if (endDateExclusiveUtc.HasValue)
        {
            itemsQuery = itemsQuery.Where(item => item.CreatedAtUtc < endDateExclusiveUtc.Value);
        }

        if (!string.IsNullOrWhiteSpace(category))
        {
            itemsQuery = itemsQuery.Where(item => item.Category == category);
        }

        var totalItems = await itemsQuery.CountAsync(cancellationToken);
        var totalPages = Math.Max(1, (int)Math.Ceiling(totalItems / (double)pageSize));
        var normalizedPage = Math.Min(page, totalPages);

        var pageItems = await itemsQuery
            .OrderByDescending(item => item.CreatedAtUtc)
            .Skip((normalizedPage - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync(cancellationToken);

        return new PagedResult<GalleryItem>
        {
            Items = pageItems,
            TotalItems = totalItems,
            Page = normalizedPage,
            PageSize = pageSize,
            TotalPages = totalPages
        };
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

