using Kinderworld.API.DTOs.Staff;
using Kinderworld.API.DTOs.Common;

namespace Kinderworld.API.Services.Interfaces;

public interface IStaffService
{
    Task<PagedResult<StaffResponse>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default);
    Task<StaffResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<StaffResponse> CreateAsync(CreateStaffRequest request, CancellationToken cancellationToken = default);
    Task<StaffResponse?> UpdateAsync(int id, UpdateStaffRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}

