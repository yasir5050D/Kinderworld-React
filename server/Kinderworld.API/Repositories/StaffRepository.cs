using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Kinderworld.API.Data;
using Kinderworld.API.DTOs.Common;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.API.Repositories;

public class StaffRepository : IStaffRepository
{
    private readonly AppDbContext _dbContext;

    public StaffRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<PagedResult<StaffMember>> GetPagedAsync(AdminListQuery query, CancellationToken cancellationToken = default)
    {
        var page = query.Page <= 0 ? 1 : query.Page;
        var pageSize = query.PageSize <= 0 ? 10 : Math.Min(query.PageSize, 100);
        var startDateUtc = query.StartDate?.ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
        var endDateExclusiveUtc = query.EndDate?.AddDays(1).ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);
        var term = query.SearchTerm?.Trim();

        var itemsQuery = _dbContext.StaffMembers.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(term))
        {
            var pattern = $"%{term}%";
            itemsQuery = itemsQuery.Where(item =>
                EF.Functions.Like(item.FullName, pattern) ||
                EF.Functions.Like(item.Designation, pattern) ||
                (item.Bio != null && EF.Functions.Like(item.Bio, pattern)));
        }

        if (startDateUtc.HasValue)
        {
            itemsQuery = itemsQuery.Where(item => item.CreatedAtUtc >= startDateUtc.Value);
        }

        if (endDateExclusiveUtc.HasValue)
        {
            itemsQuery = itemsQuery.Where(item => item.CreatedAtUtc < endDateExclusiveUtc.Value);
        }

        var totalItems = await itemsQuery.CountAsync(cancellationToken);
        var totalPages = Math.Max(1, (int)Math.Ceiling(totalItems / (double)pageSize));
        var normalizedPage = Math.Min(page, totalPages);

        var pageItems = await itemsQuery
            .OrderByDescending(item => item.CreatedAtUtc)
            .Skip((normalizedPage - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync(cancellationToken);

        return new PagedResult<StaffMember>
        {
            Items = pageItems,
            TotalItems = totalItems,
            Page = normalizedPage,
            PageSize = pageSize,
            TotalPages = totalPages
        };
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

