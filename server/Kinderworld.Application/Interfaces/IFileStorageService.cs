namespace Kinderworld.Application.Interfaces;

public interface IFileStorageService
{
    Task<string> SaveFileAsync(
        Stream fileStream,
        string originalFileName,
        string module,
        CancellationToken cancellationToken = default);

    Task DeleteFileAsync(string? fileUrl, CancellationToken cancellationToken = default);
}
