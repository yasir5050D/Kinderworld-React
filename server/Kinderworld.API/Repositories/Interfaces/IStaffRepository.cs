using Kinderworld.API.Models;
using Kinderworld.API.DTOs.Common;

namespace Kinderworld.API.Repositories.Interfaces;

public interface IStaffRepository
{
    Task<PagedResult<StaffMember>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default);
    Task<StaffMember?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(StaffMember item, CancellationToken cancellationToken = default);
    void Update(StaffMember item);
    void Remove(StaffMember item);
}

