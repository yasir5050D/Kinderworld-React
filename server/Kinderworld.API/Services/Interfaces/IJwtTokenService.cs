using Kinderworld.API.Models;

namespace Kinderworld.API.Services.Interfaces;

public interface IJwtTokenService
{
    (string Token, DateTime ExpiresAtUtc) Generate(AdminUser user);
}

