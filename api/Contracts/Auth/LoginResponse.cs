namespace Wici.Api.Contracts.Auth;

public class LoginResponse
{
    public string Token { get; set; } = string.Empty;
    public int ExpiresInSeconds { get; set; }
    public AuthenticatedUserDto User { get; set; } = new();
}
