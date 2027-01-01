namespace MijnCapstoneProject.Dtos;

public class CourseDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Capacity { get; set; }
    public int EnrollmentCount { get; set; }
    public DateTime StartDate { get; set; }
    public string Level { get; set; } = "";
}
