using Kinderworld.API.DTOs.Auth;

namespace Kinderworld.API.Services.Interfaces;

public interface IAuthService
{
    Task<LoginResponse?> LoginAsync(LoginRequest request, CancellationToken cancellationToken = default);
}

