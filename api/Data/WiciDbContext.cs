using Microsoft.EntityFrameworkCore;
using Wici.Api.Models;

namespace Wici.Api.Data;

public class WiciDbContext : DbContext
{
    public WiciDbContext(DbContextOptions<WiciDbContext> options) : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("users");
            entity.HasKey(u => u.Id);
            entity.HasIndex(u => u.Email).IsUnique();
            entity.Property(u => u.Email)
                  .HasMaxLength(256)
                  .IsRequired();
            entity.Property(u => u.PasswordHash)
                  .IsRequired();
            entity.Property(u => u.DisplayName)
                  .HasMaxLength(256);
            entity.Property(u => u.CreatedAt)
                  .HasDefaultValueSql("CURRENT_TIMESTAMP");
        });
    }
}
