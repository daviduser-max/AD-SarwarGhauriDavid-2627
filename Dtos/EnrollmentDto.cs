namespace MijnCapstoneProject.Dtos;

public class EnrollmentDto
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public string ParticipantName { get; set; } = "";
    public DateTime EnrolledAt { get; set; }
}
