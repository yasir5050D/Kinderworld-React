using Kinderworld.API.DTOs.GalleryCategories;

namespace Kinderworld.API.Services.Interfaces;

public interface IGalleryCategoryService
{
    Task<IReadOnlyList<GalleryCategoryResponse>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<GalleryCategoryResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<GalleryCategoryResponse> CreateAsync(CreateGalleryCategoryRequest request, CancellationToken cancellationToken = default);
    Task<GalleryCategoryResponse?> UpdateAsync(int id, UpdateGalleryCategoryRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
