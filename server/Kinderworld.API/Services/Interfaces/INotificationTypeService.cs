using Kinderworld.API.DTOs.NotificationTypes;

namespace Kinderworld.API.Services.Interfaces;

public interface INotificationTypeService
{
    Task<IReadOnlyList<NotificationTypeResponse>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<NotificationTypeResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<NotificationTypeResponse> CreateAsync(CreateNotificationTypeRequest request, CancellationToken cancellationToken = default);
    Task<NotificationTypeResponse?> UpdateAsync(int id, UpdateNotificationTypeRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
