using System;

namespace Wici.Api.Contracts.Auth;

public class AuthenticatedUserDto
{
    public Guid Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;
}
