using Kinderworld.Core.Entities;
using Kinderworld.Core.Interfaces;
using Kinderworld.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.Infrastructure.Repositories;

public class AdminUserRepository : IAdminUserRepository
{
    private readonly AppDbContext _dbContext;

    public AdminUserRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public Task<AdminUser?> GetByUsernameAsync(string username, CancellationToken cancellationToken = default)
    {
        return _dbContext.AdminUsers.FirstOrDefaultAsync(
            x => x.Username.ToLower() == username.ToLower(),
            cancellationToken);
    }

    public Task<bool> HasAnyAsync(CancellationToken cancellationToken = default)
    {
        return _dbContext.AdminUsers.AnyAsync(cancellationToken);
    }

    public Task AddAsync(AdminUser user, CancellationToken cancellationToken = default)
    {
        return _dbContext.AdminUsers.AddAsync(user, cancellationToken).AsTask();
    }
}
