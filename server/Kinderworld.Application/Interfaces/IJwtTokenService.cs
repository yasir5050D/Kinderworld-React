using Kinderworld.Core.Entities;

namespace Kinderworld.Application.Interfaces;

public interface IJwtTokenService
{
    (string Token, DateTime ExpiresAtUtc) Generate(AdminUser user);
}
