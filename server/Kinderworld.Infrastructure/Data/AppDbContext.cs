using Kinderworld.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<GalleryItem> GalleryItems => Set<GalleryItem>();
    public DbSet<StaffMember> StaffMembers => Set<StaffMember>();
    public DbSet<NotificationItem> Notifications => Set<NotificationItem>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<GalleryItem>(entity =>
        {
            entity.Property(x => x.Title).HasMaxLength(200).IsRequired();
            entity.Property(x => x.Category).HasMaxLength(100).IsRequired();
            entity.Property(x => x.MediaType).HasMaxLength(30).IsRequired();
            entity.Property(x => x.MediaUrl).HasMaxLength(500).IsRequired();
            entity.Property(x => x.Description).HasMaxLength(2000);
        });

        modelBuilder.Entity<StaffMember>(entity =>
        {
            entity.Property(x => x.FullName).HasMaxLength(200).IsRequired();
            entity.Property(x => x.Designation).HasMaxLength(150).IsRequired();
            entity.Property(x => x.PhotoUrl).HasMaxLength(500).IsRequired();
            entity.Property(x => x.Bio).HasMaxLength(2000);
        });

        modelBuilder.Entity<NotificationItem>(entity =>
        {
            entity.Property(x => x.Title).HasMaxLength(200).IsRequired();
            entity.Property(x => x.Content).HasMaxLength(3000).IsRequired();
        });

        modelBuilder.Entity<AdminUser>(entity =>
        {
            entity.Property(x => x.Username).HasMaxLength(100).IsRequired();
            entity.Property(x => x.PasswordHash).HasMaxLength(500).IsRequired();
            entity.Property(x => x.FullName).HasMaxLength(200).IsRequired();
            entity.HasIndex(x => x.Username).IsUnique();
        });

        base.OnModelCreating(modelBuilder);
    }
}
