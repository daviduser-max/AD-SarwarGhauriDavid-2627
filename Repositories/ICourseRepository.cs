using MijnCapstoneProject.Models;

namespace MijnCapstoneProject.Repositories;

public interface ICourseRepository
{
    Task<List<Course>> GetAllAsync();
    Task<Course?> GetByIdAsync(int id);
    Task AddAsync(Course course);
    Task UpdateAsync(Course course);
    Task DeleteAsync(Course course);
    Task<bool> ExistsByNameAsync(string name);
    Task<bool> ExistsAsync(int id);
    Task<List<Enrollment>> GetEnrollmentsAsync(int courseId);
    Task<Enrollment?> GetEnrollmentByIdAsync(int id);
    Task AddEnrollmentAsync(Enrollment enrollment);
    Task DeleteEnrollmentAsync(Enrollment enrollment);
}
