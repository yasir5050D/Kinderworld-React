using Kinderworld.API.DTOs.Staff;
using Kinderworld.API.DTOs.Common;
using Kinderworld.API.Services.Interfaces;
using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;

namespace Kinderworld.API.Services;

public class StaffService : IStaffService
{
    private readonly IStaffRepository _staffRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;

    public StaffService(
        IStaffRepository staffRepository,
        IUnitOfWork unitOfWork,
        IFileStorageService fileStorageService)
    {
        _staffRepository = staffRepository;
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
    }

    public async Task<PagedResult<StaffResponse>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default)
    {
        var paged = await _staffRepository.GetPagedAsync(query, cancellationToken);
        return new PagedResult<StaffResponse>
        {
            Items = paged.Items.Select(Map).ToList(),
            TotalItems = paged.TotalItems,
            Page = paged.Page,
            PageSize = paged.PageSize,
            TotalPages = paged.TotalPages
        };
    }

    public async Task<StaffResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var item = await _staffRepository.GetByIdAsync(id, cancellationToken);
        return item is null ? null : Map(item);
    }

    public async Task<StaffResponse> CreateAsync(CreateStaffRequest request, CancellationToken cancellationToken = default)
    {
        var entity = new StaffMember
        {
            FullName = request.FullName.Trim(),
            Designation = request.Designation.Trim(),
            Bio = request.Bio?.Trim(),
            PhotoUrl = request.PhotoUrl
        };

        await _staffRepository.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Map(entity);
    }

    public async Task<StaffResponse?> UpdateAsync(int id, UpdateStaffRequest request, CancellationToken cancellationToken = default)
    {
        var entity = await _staffRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(request.PhotoUrl) && !string.Equals(entity.PhotoUrl, request.PhotoUrl, StringComparison.OrdinalIgnoreCase))
        {
            await _fileStorageService.DeleteFileAsync(entity.PhotoUrl, cancellationToken);
            entity.PhotoUrl = request.PhotoUrl;
        }

        entity.FullName = request.FullName.Trim();
        entity.Designation = request.Designation.Trim();
        entity.Bio = request.Bio?.Trim();
        entity.UpdatedAtUtc = DateTime.UtcNow;

        _staffRepository.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Map(entity);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _staffRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return false;
        }

        _staffRepository.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        await _fileStorageService.DeleteFileAsync(entity.PhotoUrl, cancellationToken);

        return true;
    }

    private static StaffResponse Map(StaffMember item) => new()
    {
        Id = item.Id,
        FullName = item.FullName,
        Designation = item.Designation,
        Bio = item.Bio,
        PhotoUrl = item.PhotoUrl,
        CreatedAtUtc = item.CreatedAtUtc,
        UpdatedAtUtc = item.UpdatedAtUtc
    };
}

