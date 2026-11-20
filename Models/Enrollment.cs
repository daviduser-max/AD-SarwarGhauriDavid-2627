namespace MijnCapstoneProject.Models;

public class Enrollment
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public string ParticipantName { get; set; } = "";
    public DateTime EnrolledAt { get; set; } = DateTime.UtcNow;

    public Course? Course { get; set; }
}
