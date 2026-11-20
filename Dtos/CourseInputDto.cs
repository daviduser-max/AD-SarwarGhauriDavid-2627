using System.ComponentModel.DataAnnotations;

namespace MijnCapstoneProject.Dtos;

public class CourseInputDto
{
    [Required(ErrorMessage = "Name is required.")]
    [MinLength(1, ErrorMessage = "Name cannot be empty.")]
    public string Name { get; set; } = "";

    [Required(ErrorMessage = "Capacity is required.")]
    [Range(1, int.MaxValue, ErrorMessage = "Capacity must be greater than 0.")]
    public int Capacity { get; set; }

    public DateTime StartDate { get; set; }

    [Required(ErrorMessage = "Level is required.")]
    [RegularExpression("^(Beginner|Intermediate|Advanced)$", ErrorMessage = "Level must be Beginner, Intermediate or Advanced.")]
    public string Level { get; set; } = "";
}
