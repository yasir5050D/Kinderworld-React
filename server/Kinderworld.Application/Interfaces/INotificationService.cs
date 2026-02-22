using Kinderworld.Application.Contracts.Notifications;

namespace Kinderworld.Application.Interfaces;

public interface INotificationService
{
    Task<IReadOnlyList<NotificationResponse>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<NotificationResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<NotificationResponse> CreateAsync(CreateNotificationRequest request, CancellationToken cancellationToken = default);
    Task<NotificationResponse?> UpdateAsync(int id, UpdateNotificationRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
