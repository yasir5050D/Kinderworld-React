using Kinderworld.API.Models;
using Kinderworld.API.DTOs.Common;

namespace Kinderworld.API.Repositories.Interfaces;

public interface INotificationRepository
{
    Task<PagedResult<NotificationItem>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default);
    Task<NotificationItem?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(NotificationItem item, CancellationToken cancellationToken = default);
    void Update(NotificationItem item);
    void Remove(NotificationItem item);
}

