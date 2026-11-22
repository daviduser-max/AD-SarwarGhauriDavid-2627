using MijnCapstoneProject.Models;

namespace MijnCapstoneProject.Repositories;

public interface IUserRepository
{
    Task<User?> GetByUsernameAsync(string username);
    Task AddAsync(User user);
}
