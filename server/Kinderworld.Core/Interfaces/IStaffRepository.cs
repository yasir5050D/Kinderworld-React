using Kinderworld.Core.Entities;

namespace Kinderworld.Core.Interfaces;

public interface IStaffRepository
{
    Task<IReadOnlyList<StaffMember>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<StaffMember?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(StaffMember item, CancellationToken cancellationToken = default);
    void Update(StaffMember item);
    void Remove(StaffMember item);
}
