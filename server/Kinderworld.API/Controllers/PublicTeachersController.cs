using Kinderworld.API.DTOs.Common;
using Kinderworld.API.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Kinderworld.API.Controllers;

[ApiController]
[Route("api/teachers")]
[AllowAnonymous]
public class PublicTeachersController : ControllerBase
{
    private readonly IStaffService _staffService;

    public PublicTeachersController(IStaffService staffService)
    {
        _staffService = staffService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] AdminListQuery query, CancellationToken cancellationToken)
    {
        // We reuse StaffService to get the list of teachers
        var items = await _staffService.GetPagedAsync(query, cancellationToken);
        return Ok(items);
    }
}
