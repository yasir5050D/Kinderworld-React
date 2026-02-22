using Kinderworld.API.DTOs.Notifications;
using Kinderworld.API.DTOs.Common;

namespace Kinderworld.API.Services.Interfaces;

public interface INotificationService
{
    Task<PagedResult<NotificationResponse>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default);
    Task<NotificationResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<NotificationResponse> CreateAsync(CreateNotificationRequest request, CancellationToken cancellationToken = default);
    Task<NotificationResponse?> UpdateAsync(int id, UpdateNotificationRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}

