using Kinderworld.API.Models;

namespace Kinderworld.API.Repositories.Interfaces;

public interface INotificationTypeRepository
{
    Task<IReadOnlyList<NotificationType>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<NotificationType?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<bool> ExistsByNameAsync(string name, int? excludingId = null, CancellationToken cancellationToken = default);
    Task AddAsync(NotificationType item, CancellationToken cancellationToken = default);
    void Update(NotificationType item);
    void Remove(NotificationType item);
}
