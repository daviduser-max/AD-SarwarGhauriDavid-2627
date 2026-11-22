using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MijnCapstoneProject.Dtos;
using MijnCapstoneProject.Services;

namespace MijnCapstoneProject.Controllers;

[ApiController]
[Route("courses")]
public class CoursesController : ControllerBase
{
    private readonly ICourseService _service;

    public CoursesController(ICourseService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var courses = await _service.GetAllAsync();
        return Ok(courses);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var course = await _service.GetByIdAsync(id);
        if (course is null)
        {
            return NotFound();
        }
        return Ok(course);
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create(CourseInputDto dto)
    {
        var created = await _service.CreateAsync(dto);
        if (created is null)
        {
            return Problem(
                title: "A course with this name already exists.",
                statusCode: StatusCodes.Status409Conflict);
        }
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, CourseInputDto dto)
    {
        var success = await _service.UpdateAsync(id, dto);
        if (!success)
        {
            return NotFound();
        }
        return NoContent();
    }

    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await _service.DeleteAsync(id);
        if (!success)
        {
            return NotFound();
        }
        return NoContent();
    }
}
