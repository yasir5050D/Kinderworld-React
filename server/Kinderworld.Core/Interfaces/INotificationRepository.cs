using Kinderworld.Core.Entities;

namespace Kinderworld.Core.Interfaces;

public interface INotificationRepository
{
    Task<IReadOnlyList<NotificationItem>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<NotificationItem?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(NotificationItem item, CancellationToken cancellationToken = default);
    void Update(NotificationItem item);
    void Remove(NotificationItem item);
}
