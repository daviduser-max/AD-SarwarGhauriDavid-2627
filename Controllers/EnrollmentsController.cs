using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MijnCapstoneProject.Dtos;
using MijnCapstoneProject.Services;

namespace MijnCapstoneProject.Controllers;

[ApiController]
[Route("courses/{courseId}/enrollments")]
public class EnrollmentsController : ControllerBase
{
    private readonly ICourseService _service;

    public EnrollmentsController(ICourseService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(int courseId)
    {
        var enrollments = await _service.GetEnrollmentsAsync(courseId);
        if (enrollments is null)
        {
            return NotFound();
        }
        return Ok(enrollments);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create(int courseId, EnrollmentInputDto dto)
    {
        var result = await _service.AddEnrollmentAsync(courseId, dto);
        if (result.Status == EnrollmentStatus.NotFound)
        {
            return NotFound();
        }
        if (result.Status == EnrollmentStatus.AlreadyEnrolled)
        {
            return Problem(
                title: "This participant is already enrolled in this course.",
                statusCode: StatusCodes.Status409Conflict);
        }
        if (result.Status == EnrollmentStatus.CourseFull)
        {
            return Problem(
                title: "This course has reached its maximum capacity.",
                statusCode: StatusCodes.Status409Conflict);
        }
        return Created($"/courses/{courseId}/enrollments/{result.Enrollment!.Id}", result.Enrollment);
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int courseId, int id)
    {
        var success = await _service.DeleteEnrollmentAsync(courseId, id);
        if (!success)
        {
            return NotFound();
        }
        return NoContent();
    }
}
