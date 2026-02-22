using Kinderworld.Application.Contracts.Auth;

namespace Kinderworld.Application.Interfaces;

public interface IAuthService
{
    Task<LoginResponse?> LoginAsync(LoginRequest request, CancellationToken cancellationToken = default);
}
