using Kinderworld.Application.Contracts.Staff;

namespace Kinderworld.Application.Interfaces;

public interface IStaffService
{
    Task<IReadOnlyList<StaffResponse>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<StaffResponse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<StaffResponse> CreateAsync(CreateStaffRequest request, CancellationToken cancellationToken = default);
    Task<StaffResponse?> UpdateAsync(int id, UpdateStaffRequest request, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
