using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Wici.Api.Configuration;
using Wici.Api.Models;

namespace Wici.Api.Services;

public class JwtTokenService
{
    private readonly JwtSettings _settings;
    private readonly byte[] _signingKeyBytes;

    public JwtTokenService(IOptions<JwtSettings> options)
    {
        _settings = options.Value;

        if (string.IsNullOrWhiteSpace(_settings.Key))
        {
            throw new InvalidOperationException("JWT signing key is missing. Configure Jwt:Key in settings or environment variables.");
        }

        _signingKeyBytes = Encoding.UTF8.GetBytes(_settings.Key);
    }

    public string CreateToken(User user)
    {
        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            new Claim("name", string.IsNullOrWhiteSpace(user.DisplayName) ? user.Email : user.DisplayName)
        };

        var credentials = new SigningCredentials(
            new SymmetricSecurityKey(_signingKeyBytes),
            SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _settings.Issuer,
            audience: _settings.Audience,
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(_settings.ExpiresMinutes),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public int GetExpiresInSeconds() => _settings.ExpiresMinutes * 60;
}
