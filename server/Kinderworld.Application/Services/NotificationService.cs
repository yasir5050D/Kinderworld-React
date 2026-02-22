using Kinderworld.Application.Contracts.Notifications;
using Kinderworld.Application.Interfaces;
using Kinderworld.Core.Entities;
using Kinderworld.Core.Interfaces;

namespace Kinderworld.Application.Services;

public class NotificationService : INotificationService
{
    private readonly INotificationRepository _notificationRepository;
    private readonly IUnitOfWork _unitOfWork;

    public NotificationService(INotificationRepository notificationRepository, IUnitOfWork unitOfWork)
    {
        _notificationRepository = notificationRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<NotificationResponse>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var items = await _notificationRepository.GetAllAsync(cancellationToken);
        return items.Select(Map).ToList();
    }

    public async Task<NotificationResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var item = await _notificationRepository.GetByIdAsync(id, cancellationToken);
        return item is null ? null : Map(item);
    }

    public async Task<NotificationResponse> CreateAsync(CreateNotificationRequest request, CancellationToken cancellationToken = default)
    {
        var entity = new NotificationItem
        {
            Title = request.Title.Trim(),
            Content = request.Content.Trim(),
            PublishedOn = request.PublishedOn,
            IsActive = request.IsActive
        };

        await _notificationRepository.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Map(entity);
    }

    public async Task<NotificationResponse?> UpdateAsync(int id, UpdateNotificationRequest request, CancellationToken cancellationToken = default)
    {
        var entity = await _notificationRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return null;
        }

        entity.Title = request.Title.Trim();
        entity.Content = request.Content.Trim();
        entity.PublishedOn = request.PublishedOn;
        entity.IsActive = request.IsActive;
        entity.UpdatedAtUtc = DateTime.UtcNow;

        _notificationRepository.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Map(entity);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _notificationRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return false;
        }

        _notificationRepository.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static NotificationResponse Map(NotificationItem item) => new()
    {
        Id = item.Id,
        Title = item.Title,
        Content = item.Content,
        PublishedOn = item.PublishedOn,
        IsActive = item.IsActive,
        CreatedAtUtc = item.CreatedAtUtc,
        UpdatedAtUtc = item.UpdatedAtUtc
    };
}
