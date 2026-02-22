using Kinderworld.API.DTOs.NotificationTypes;
using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Kinderworld.API.Services.Interfaces;

namespace Kinderworld.API.Services;

public class NotificationTypeService : INotificationTypeService
{
    private readonly INotificationTypeRepository _typeRepository;
    private readonly IUnitOfWork _unitOfWork;

    public NotificationTypeService(INotificationTypeRepository typeRepository, IUnitOfWork unitOfWork)
    {
        _typeRepository = typeRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<NotificationTypeResponse>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var items = await _typeRepository.GetAllAsync(cancellationToken);
        return items.Select(Map).ToList();
    }

    public async Task<NotificationTypeResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var item = await _typeRepository.GetByIdAsync(id, cancellationToken);
        return item is null ? null : Map(item);
    }

    public async Task<NotificationTypeResponse> CreateAsync(CreateNotificationTypeRequest request, CancellationToken cancellationToken = default)
    {
        var name = request.Name.Trim();
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new InvalidOperationException("Type name is required.");
        }

        var alreadyExists = await _typeRepository.ExistsByNameAsync(name, null, cancellationToken);
        if (alreadyExists)
        {
            throw new InvalidOperationException("Type already exists.");
        }

        var entity = new NotificationType
        {
            Name = name
        };

        await _typeRepository.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return Map(entity);
    }

    public async Task<NotificationTypeResponse?> UpdateAsync(int id, UpdateNotificationTypeRequest request, CancellationToken cancellationToken = default)
    {
        var entity = await _typeRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return null;
        }

        var name = request.Name.Trim();
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new InvalidOperationException("Type name is required.");
        }

        var alreadyExists = await _typeRepository.ExistsByNameAsync(name, id, cancellationToken);
        if (alreadyExists)
        {
            throw new InvalidOperationException("Type already exists.");
        }

        entity.Name = name;
        entity.UpdatedAtUtc = DateTime.UtcNow;
        _typeRepository.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return Map(entity);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _typeRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return false;
        }

        _typeRepository.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static NotificationTypeResponse Map(NotificationType item) => new()
    {
        Id = item.Id,
        Name = item.Name,
        CreatedAtUtc = item.CreatedAtUtc,
        UpdatedAtUtc = item.UpdatedAtUtc
    };
}
