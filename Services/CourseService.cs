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

    public async Task<CourseDetailDto?> GetByIdAsync(int id)
    {
        var course = await _repository.GetByIdAsync(id);
        return course?.ToDetailDto();
    }

    public async Task<CourseDto?> CreateAsync(CourseInputDto dto)
    {
        // Business rule from Les 5: prevent duplicate course names
        if (await _repository.ExistsByNameAsync(dto.Name))
        {
            return null;
        }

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

    public async Task<List<EnrollmentDto>?> GetEnrollmentsAsync(int courseId)
    {
        if (!await _repository.ExistsAsync(courseId))
        {
            return null;
        }

        var enrollments = await _repository.GetEnrollmentsAsync(courseId);
        return enrollments.Select(e => e.ToDto()).ToList();
    }

    public async Task<EnrollmentResult> AddEnrollmentAsync(int courseId, EnrollmentInputDto dto)
    {
        var course = await _repository.GetByIdAsync(courseId);
        if (course is null)
        {
            return EnrollmentResult.CourseNotFound();
        }

        // Extra business rule from Capstone: prevent duplicate enrollment in the same course
        var participantName = dto.ParticipantName.Trim();
        if (course.Enrollments.Any(e => e.ParticipantName.Equals(participantName, StringComparison.OrdinalIgnoreCase)))
        {
            return EnrollmentResult.Duplicate();
        }

        // Business rule from Les 5 & Capstone: prevent enrollment on full course
        if (course.Enrollments.Count >= course.Capacity)
        {
            return EnrollmentResult.Full();
        }

        var enrollment = dto.ToEntity(courseId);
        enrollment.ParticipantName = participantName;
        await _repository.AddEnrollmentAsync(enrollment);
        return EnrollmentResult.Ok(enrollment.ToDto());
    }

    public async Task<bool> DeleteEnrollmentAsync(int courseId, int id)
    {
        if (!await _repository.ExistsAsync(courseId))
        {
            return false;
        }

        var enrollment = await _repository.GetEnrollmentByIdAsync(id);
        if (enrollment is null || enrollment.CourseId != courseId)
        {
            return false;
        }

        await _repository.DeleteEnrollmentAsync(enrollment);
        return true;
    }
}
