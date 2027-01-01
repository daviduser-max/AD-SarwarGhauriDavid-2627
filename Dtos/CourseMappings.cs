using MijnCapstoneProject.Models;

namespace MijnCapstoneProject.Dtos;

public static class CourseMappings
{
    public static CourseDto ToDto(this Course course)
    {
        return new CourseDto
        {
            Id = course.Id,
            Name = course.Name,
            Capacity = course.Capacity,
            EnrollmentCount = course.Enrollments.Count,
            StartDate = course.StartDate,
            Level = course.Level
        };
    }

    public static CourseDetailDto ToDetailDto(this Course course)
    {
        return new CourseDetailDto
        {
            Id = course.Id,
            Name = course.Name,
            Capacity = course.Capacity,
            StartDate = course.StartDate,
            Level = course.Level,
            Enrollments = course.Enrollments.Select(e => new EnrollmentDto
            {
                Id = e.Id,
                CourseId = e.CourseId,
                ParticipantName = e.ParticipantName,
                EnrolledAt = e.EnrolledAt
            }).ToList()
        };
    }

    public static Course ToEntity(this CourseInputDto dto)
    {
        return new Course
        {
            Name = dto.Name,
            Capacity = dto.Capacity,
            StartDate = dto.StartDate,
            Level = dto.Level
        };
    }
}
