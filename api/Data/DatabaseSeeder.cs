using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Wici.Api.Models;

namespace Wici.Api.Data;

public class DatabaseSeeder
{
    private readonly WiciDbContext _dbContext;
    private readonly IPasswordHasher<User> _passwordHasher;
    private readonly IConfiguration _configuration;
    private readonly ILogger<DatabaseSeeder> _logger;

    public DatabaseSeeder(
        WiciDbContext dbContext,
        IPasswordHasher<User> passwordHasher,
        IConfiguration configuration,
        ILogger<DatabaseSeeder> logger)
    {
        _dbContext = dbContext;
        _passwordHasher = passwordHasher;
        _configuration = configuration;
        _logger = logger;
    }

    public async Task SeedAsync()
    {
        var adminEmail = _configuration["SeedUsers:Admin:Email"] ?? "admin@wici.local";
        var adminPassword = _configuration["SeedUsers:Admin:Password"] ?? "Admin123!";
        var adminDisplayName = _configuration["SeedUsers:Admin:DisplayName"] ?? "Wici Admin";

        var normalizedEmail = adminEmail.Trim().ToLowerInvariant();

        var existingAdmin = await _dbContext.Users
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Email == normalizedEmail);

        if (existingAdmin != null)
        {
            _logger.LogInformation("Admin user already exists with email {Email}", normalizedEmail);
            return;
        }

        var adminUser = new User
        {
            Email = normalizedEmail,
            DisplayName = adminDisplayName
        };

        adminUser.PasswordHash = _passwordHasher.HashPassword(adminUser, adminPassword);

        _dbContext.Users.Add(adminUser);
        await _dbContext.SaveChangesAsync();

        _logger.LogInformation("Seeded admin user with email {Email}", normalizedEmail);
    }
}
