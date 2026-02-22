using Kinderworld.API.Models;
using Kinderworld.API.Repositories.Interfaces;
using Kinderworld.API.Data;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.API.Repositories;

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

