using MijnCapstoneProject.Dtos;

namespace MijnCapstoneProject.Services;

public interface ICourseService
{
    Task<List<CourseDto>> GetAllAsync();
    Task<CourseDetailDto?> GetByIdAsync(int id);
    Task<CourseDto?> CreateAsync(CourseInputDto dto);
    Task<bool> UpdateAsync(int id, CourseInputDto dto);
    Task<bool> DeleteAsync(int id);
}
