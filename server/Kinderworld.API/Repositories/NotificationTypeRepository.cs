using Kinderworld.API.Data;
using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.API.Repositories;

public class NotificationTypeRepository : INotificationTypeRepository
{
    private readonly AppDbContext _dbContext;

    public NotificationTypeRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<NotificationType>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.NotificationTypes
            .OrderBy(item => item.Name)
            .AsNoTracking()
            .ToListAsync(cancellationToken);
    }

    public Task<NotificationType?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return _dbContext.NotificationTypes.FirstOrDefaultAsync(item => item.Id == id, cancellationToken);
    }

    public Task<bool> ExistsByNameAsync(string name, int? excludingId = null, CancellationToken cancellationToken = default)
    {
        var normalized = name.Trim();
        return _dbContext.NotificationTypes.AnyAsync(
            item => item.Name == normalized && (!excludingId.HasValue || item.Id != excludingId.Value),
            cancellationToken);
    }

    public async Task AddAsync(NotificationType item, CancellationToken cancellationToken = default)
    {
        await _dbContext.NotificationTypes.AddAsync(item, cancellationToken);
    }

    public void Update(NotificationType item)
    {
        _dbContext.NotificationTypes.Update(item);
    }

    public void Remove(NotificationType item)
    {
        _dbContext.NotificationTypes.Remove(item);
    }
}
