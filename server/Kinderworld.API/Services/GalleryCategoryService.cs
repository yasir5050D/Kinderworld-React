using Kinderworld.API.DTOs.GalleryCategories;
using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Kinderworld.API.Services.Interfaces;

namespace Kinderworld.API.Services;

public class GalleryCategoryService : IGalleryCategoryService
{
    private readonly IGalleryCategoryRepository _categoryRepository;
    private readonly IUnitOfWork _unitOfWork;

    public GalleryCategoryService(IGalleryCategoryRepository categoryRepository, IUnitOfWork unitOfWork)
    {
        _categoryRepository = categoryRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<GalleryCategoryResponse>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var items = await _categoryRepository.GetAllAsync(cancellationToken);
        return items.Select(Map).ToList();
    }

    public async Task<GalleryCategoryResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var item = await _categoryRepository.GetByIdAsync(id, cancellationToken);
        return item is null ? null : Map(item);
    }

    public async Task<GalleryCategoryResponse> CreateAsync(CreateGalleryCategoryRequest request, CancellationToken cancellationToken = default)
    {
        var name = request.Name.Trim();
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new InvalidOperationException("Category name is required.");
        }

        var alreadyExists = await _categoryRepository.ExistsByNameAsync(name, null, cancellationToken);
        if (alreadyExists)
        {
            throw new InvalidOperationException("Category already exists.");
        }

        var entity = new GalleryCategory
        {
            Name = name
        };

        await _categoryRepository.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return Map(entity);
    }

    public async Task<GalleryCategoryResponse?> UpdateAsync(int id, UpdateGalleryCategoryRequest request, CancellationToken cancellationToken = default)
    {
        var entity = await _categoryRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return null;
        }

        var name = request.Name.Trim();
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new InvalidOperationException("Category name is required.");
        }

        var alreadyExists = await _categoryRepository.ExistsByNameAsync(name, id, cancellationToken);
        if (alreadyExists)
        {
            throw new InvalidOperationException("Category already exists.");
        }

        entity.Name = name;
        entity.UpdatedAtUtc = DateTime.UtcNow;
        _categoryRepository.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return Map(entity);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _categoryRepository.GetByIdAsync(id, cancellationToken);
        if (entity is null)
        {
            return false;
        }

        _categoryRepository.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static GalleryCategoryResponse Map(GalleryCategory item) => new()
    {
        Id = item.Id,
        Name = item.Name,
        CreatedAtUtc = item.CreatedAtUtc,
        UpdatedAtUtc = item.UpdatedAtUtc
    };
}
