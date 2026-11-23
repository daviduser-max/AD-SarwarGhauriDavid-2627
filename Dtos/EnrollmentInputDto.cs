using System.ComponentModel.DataAnnotations;

namespace MijnCapstoneProject.Dtos;

public class EnrollmentInputDto
{
    [Required(ErrorMessage = "Participant name is required.")]
    [MinLength(1, ErrorMessage = "Participant name cannot be empty.")]
    public string ParticipantName { get; set; } = "";
}
