using Kinderworld.Application.Interfaces;
using Microsoft.Extensions.Hosting;

namespace Kinderworld.Infrastructure.Services;

public class LocalFileStorageService : IFileStorageService
{
    private readonly IHostEnvironment _hostEnvironment;

    public LocalFileStorageService(IHostEnvironment hostEnvironment)
    {
        _hostEnvironment = hostEnvironment;
    }

    public async Task<string> SaveFileAsync(
        Stream fileStream,
        string originalFileName,
        string module,
        CancellationToken cancellationToken = default)
    {
        var safeModule = Sanitize(module);
        var uploadsRoot = Path.Combine(GetWebRootPath(), "uploads", safeModule);
        Directory.CreateDirectory(uploadsRoot);

        var extension = Path.GetExtension(originalFileName);
        if (string.IsNullOrWhiteSpace(extension))
        {
            extension = ".bin";
        }

        var fileName = $"{Guid.NewGuid():N}{extension.ToLowerInvariant()}";
        var fullPath = Path.Combine(uploadsRoot, fileName);

        await using var output = new FileStream(fullPath, FileMode.CreateNew, FileAccess.Write, FileShare.None);
        await fileStream.CopyToAsync(output, cancellationToken);

        return $"/uploads/{safeModule}/{fileName}";
    }

    public Task DeleteFileAsync(string? fileUrl, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(fileUrl))
        {
            return Task.CompletedTask;
        }

        var relativePath = fileUrl.Trim().TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
        if (!relativePath.StartsWith("uploads", StringComparison.OrdinalIgnoreCase))
        {
            return Task.CompletedTask;
        }

        var fullPath = Path.Combine(GetWebRootPath(), relativePath);
        if (File.Exists(fullPath))
        {
            File.Delete(fullPath);
        }

        return Task.CompletedTask;
    }

    private string GetWebRootPath()
    {
        var webRoot = Path.Combine(_hostEnvironment.ContentRootPath, "wwwroot");
        Directory.CreateDirectory(webRoot);
        return webRoot;
    }

    private static string Sanitize(string module)
    {
        var chars = module
            .Trim()
            .ToLowerInvariant()
            .Where(char.IsLetterOrDigit)
            .ToArray();

        return chars.Length == 0 ? "default" : new string(chars);
    }
}
