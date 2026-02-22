using Kinderworld.API.DTOs.Notifications;
using Kinderworld.API.DTOs.Common;
using Kinderworld.API.Services.Interfaces;
using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;

namespace Kinderworld.API.Services;

public class NotificationService : INotificationService
{
    private readonly INotificationRepository _notificationRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;

    public NotificationService(
        INotificationRepository notificationRepository,
        IUnitOfWork unitOfWork,
        IFileStorageService fileStorageService)
    {
        _notificationRepository = notificationRepository;
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
    }

    public async Task<PagedResult<NotificationResponse>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default)
    {
        var paged = await _notificationRepository.GetPagedAsync(query, cancellationToken);
        return new PagedResult<NotificationResponse>
        {
            Items = paged.Items.Select(Map).ToList(),
            TotalItems = paged.TotalItems,
            Page = paged.Page,
            PageSize = paged.PageSize,
            TotalPages = paged.TotalPages
        };
    }

    public async Task<NotificationResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var item = await _notificationRepository.GetByIdAsync(id, cancellationToken);
        return item is null ? null : Map(item);
    }

    public async Task<NotificationResponse> CreateAsync(CreateNotificationRequest request, CancellationToken cancellationToken = default)
    {
        var type = request.Type.Trim();
        if (string.IsNullOrWhiteSpace(type))
        {
            throw new InvalidOperationException("Notification type is required.");
        }

        var entity = new NotificationItem
        {
            Title = request.Title.Trim(),
            Type = type,
            Content = request.Content.Trim(),
            ImageUrl = request.ImageUrl,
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

        var type = request.Type.Trim();
        if (string.IsNullOrWhiteSpace(type))
        {
            throw new InvalidOperationException("Notification type is required.");
        }

        entity.Title = request.Title.Trim();
        entity.Type = type;
        entity.Content = request.Content.Trim();
        if (!string.IsNullOrWhiteSpace(request.ImageUrl) && !string.Equals(entity.ImageUrl, request.ImageUrl, StringComparison.OrdinalIgnoreCase))
        {
            await _fileStorageService.DeleteFileAsync(entity.ImageUrl, cancellationToken);
            entity.ImageUrl = request.ImageUrl;
        }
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
        await _fileStorageService.DeleteFileAsync(entity.ImageUrl, cancellationToken);
        return true;
    }

    private static NotificationResponse Map(NotificationItem item) => new()
    {
        Id = item.Id,
        Title = item.Title,
        Type = item.Type,
        Content = item.Content,
        ImageUrl = item.ImageUrl,
        PublishedOn = item.PublishedOn,
        IsActive = item.IsActive,
        CreatedAtUtc = item.CreatedAtUtc,
        UpdatedAtUtc = item.UpdatedAtUtc
    };
}

