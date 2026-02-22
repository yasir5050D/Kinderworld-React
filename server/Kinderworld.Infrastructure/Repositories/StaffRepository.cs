using Kinderworld.Core.Entities;
using Kinderworld.Core.Interfaces;
using Kinderworld.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.Infrastructure.Repositories;

public class StaffRepository : IStaffRepository
{
    private readonly AppDbContext _dbContext;

    public StaffRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<StaffMember>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.StaffMembers
            .OrderByDescending(x => x.CreatedAtUtc)
            .AsNoTracking()
            .ToListAsync(cancellationToken);
    }

    public Task<StaffMember?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return _dbContext.StaffMembers.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task AddAsync(StaffMember item, CancellationToken cancellationToken = default)
    {
        await _dbContext.StaffMembers.AddAsync(item, cancellationToken);
    }

    public void Update(StaffMember item)
    {
        _dbContext.StaffMembers.Update(item);
    }

    public void Remove(StaffMember item)
    {
        _dbContext.StaffMembers.Remove(item);
    }
}
