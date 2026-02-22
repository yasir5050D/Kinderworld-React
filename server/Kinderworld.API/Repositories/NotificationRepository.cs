using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Kinderworld.API.Data;
using Kinderworld.API.DTOs.Common;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.API.Repositories;

public class NotificationRepository : INotificationRepository
{
    private readonly AppDbContext _dbContext;

    public NotificationRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<PagedResult<NotificationItem>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default)
    {
        var page = query.Page <= 0 ? 1 : query.Page;
        var pageSize = query.PageSize <= 0 ? 10 : Math.Min(query.PageSize, 100);
        var term = query.SearchTerm?.Trim();

        var itemsQuery = _dbContext.Notifications.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(term))
        {
            var pattern = $"%{term}%";
            itemsQuery = itemsQuery.Where(item =>
                EF.Functions.Like(item.Title, pattern) ||
                EF.Functions.Like(item.Type, pattern) ||
                EF.Functions.Like(item.Content, pattern));
        }

        if (query.StartDate.HasValue)
        {
            itemsQuery = itemsQuery.Where(item => item.PublishedOn >= query.StartDate.Value);
        }

        if (query.EndDate.HasValue)
        {
            itemsQuery = itemsQuery.Where(item => item.PublishedOn <= query.EndDate.Value);
        }

        var totalItems = await itemsQuery.CountAsync(cancellationToken);
        var totalPages = Math.Max(1, (int)Math.Ceiling(totalItems / (double)pageSize));
        var normalizedPage = Math.Min(page, totalPages);

        var pageItems = await itemsQuery
            .OrderByDescending(item => item.PublishedOn)
            .ThenByDescending(item => item.CreatedAtUtc)
            .Skip((normalizedPage - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync(cancellationToken);

        return new PagedResult<NotificationItem>
        {
            Items = pageItems,
            TotalItems = totalItems,
            Page = normalizedPage,
            PageSize = pageSize,
            TotalPages = totalPages
        };
    }

    public Task<NotificationItem?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return _dbContext.Notifications.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task AddAsync(NotificationItem item, CancellationToken cancellationToken = default)
    {
        await _dbContext.Notifications.AddAsync(item, cancellationToken);
    }

    public void Update(NotificationItem item)
    {
        _dbContext.Notifications.Update(item);
    }

    public void Remove(NotificationItem item)
    {
        _dbContext.Notifications.Remove(item);
    }
}

