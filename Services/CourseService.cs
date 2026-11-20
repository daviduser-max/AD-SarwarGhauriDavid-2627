using MijnCapstoneProject.Dtos;
using MijnCapstoneProject.Repositories;

namespace MijnCapstoneProject.Services;

public class CourseService : ICourseService
{
    private readonly ICourseRepository _repository;

    public CourseService(ICourseRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<CourseDto>> GetAllAsync()
    {
        var courses = await _repository.GetAllAsync();
        return courses.Select(c => c.ToDto()).ToList();
    }

    public async Task<CourseDto?> GetByIdAsync(int id)
    {
        var course = await _repository.GetByIdAsync(id);
        return course?.ToDto();
    }

    public async Task<CourseDto?> CreateAsync(CourseInputDto dto)
    {
        var course = dto.ToEntity();
        await _repository.AddAsync(course);
        return course.ToDto();
    }

    public async Task<bool> UpdateAsync(int id, CourseInputDto dto)
    {
        var course = await _repository.GetByIdAsync(id);
        if (course is null)
        {
            return false;
        }

        course.Name = dto.Name;
        course.Capacity = dto.Capacity;
        course.StartDate = dto.StartDate;
        course.Level = dto.Level;

        await _repository.UpdateAsync(course);
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var course = await _repository.GetByIdAsync(id);
        if (course is null)
        {
            return false;
        }

        await _repository.DeleteAsync(course);
        return true;
    }
}
