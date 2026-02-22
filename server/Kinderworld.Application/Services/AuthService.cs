using Kinderworld.Application.Contracts.Auth;
using Kinderworld.Application.Interfaces;
using Kinderworld.Core.Interfaces;

namespace Kinderworld.Application.Services;

public class AuthService : IAuthService
{
    private readonly IAdminUserRepository _adminUserRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly IJwtTokenService _jwtTokenService;

    public AuthService(
        IAdminUserRepository adminUserRepository,
        IPasswordHasher passwordHasher,
        IJwtTokenService jwtTokenService)
    {
        _adminUserRepository = adminUserRepository;
        _passwordHasher = passwordHasher;
        _jwtTokenService = jwtTokenService;
    }

    public async Task<LoginResponse?> LoginAsync(LoginRequest request, CancellationToken cancellationToken = default)
    {
        var username = request.Username.Trim();
        if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(request.Password))
        {
            return null;
        }

        var user = await _adminUserRepository.GetByUsernameAsync(username, cancellationToken);
        if (user is null || !user.IsActive)
        {
            return null;
        }

        var valid = _passwordHasher.Verify(request.Password, user.PasswordHash);
        if (!valid)
        {
            return null;
        }

        var tokenResult = _jwtTokenService.Generate(user);

        return new LoginResponse
        {
            Token = tokenResult.Token,
            ExpiresAtUtc = tokenResult.ExpiresAtUtc,
            User = new AdminUserResponse
            {
                Id = user.Id,
                Username = user.Username,
                FullName = user.FullName
            }
        };
    }
}
