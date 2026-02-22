using Kinderworld.API.Models;
using Microsoft.EntityFrameworkCore;

namespace Kinderworld.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<GalleryItem> GalleryItems => Set<GalleryItem>();
    public DbSet<GalleryCategory> GalleryCategories => Set<GalleryCategory>();
    public DbSet<StaffMember> StaffMembers => Set<StaffMember>();
    public DbSet<NotificationItem> Notifications => Set<NotificationItem>();
    public DbSet<NotificationType> NotificationTypes => Set<NotificationType>();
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
            entity.Property(x => x.Type).HasMaxLength(100).IsRequired();
            entity.Property(x => x.Content).HasMaxLength(3000).IsRequired();
            entity.Property(x => x.ImageUrl).HasMaxLength(500);
        });

        modelBuilder.Entity<GalleryCategory>(entity =>
        {
            entity.Property(x => x.Name).HasMaxLength(100).IsRequired();
            entity.HasIndex(x => x.Name).IsUnique();
        });

        modelBuilder.Entity<NotificationType>(entity =>
        {
            entity.Property(x => x.Name).HasMaxLength(100).IsRequired();
            entity.HasIndex(x => x.Name).IsUnique();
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

