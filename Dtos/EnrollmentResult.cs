namespace MijnCapstoneProject.Dtos;

public enum EnrollmentStatus
{
    Success,
    NotFound,
    CourseFull,
    AlreadyEnrolled
}

public class EnrollmentResult
{
    public EnrollmentStatus Status { get; set; }
    public EnrollmentDto? Enrollment { get; set; }

    public static EnrollmentResult Ok(EnrollmentDto enrollment) =>
        new() { Status = EnrollmentStatus.Success, Enrollment = enrollment };

    public static EnrollmentResult CourseNotFound() =>
        new() { Status = EnrollmentStatus.NotFound };

    public static EnrollmentResult Full() =>
        new() { Status = EnrollmentStatus.CourseFull };

    public static EnrollmentResult Duplicate() =>
        new() { Status = EnrollmentStatus.AlreadyEnrolled };
}
