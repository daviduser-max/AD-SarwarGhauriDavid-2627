namespace MijnCapstoneProject.Dtos;

public class CourseDetailDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Capacity { get; set; }
    public DateTime StartDate { get; set; }
    public string Level { get; set; } = "";
    public List<EnrollmentDto> Enrollments { get; set; } = new();
}
