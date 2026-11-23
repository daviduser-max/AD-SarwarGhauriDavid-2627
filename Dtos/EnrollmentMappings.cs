using MijnCapstoneProject.Models;

namespace MijnCapstoneProject.Dtos;

public static class EnrollmentMappings
{
    public static EnrollmentDto ToDto(this Enrollment enrollment)
    {
        return new EnrollmentDto
        {
            Id = enrollment.Id,
            CourseId = enrollment.CourseId,
            ParticipantName = enrollment.ParticipantName,
            EnrolledAt = enrollment.EnrolledAt
        };
    }

    public static Enrollment ToEntity(this EnrollmentInputDto dto, int courseId)
    {
        return new Enrollment
        {
            CourseId = courseId,
            ParticipantName = dto.ParticipantName,
            EnrolledAt = DateTime.UtcNow
        };
    }
}
