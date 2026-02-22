using Kinderworld.Core.Entities;
using Kinderworld.Core.Interfaces;
using Kinderworld.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.Infrastructure.Repositories;

public class NotificationRepository : INotificationRepository
{
    private readonly AppDbContext _dbContext;

    public NotificationRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<NotificationItem>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.Notifications
            .OrderByDescending(x => x.PublishedOn)
            .ThenByDescending(x => x.CreatedAtUtc)
            .AsNoTracking()
            .ToListAsync(cancellationToken);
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
