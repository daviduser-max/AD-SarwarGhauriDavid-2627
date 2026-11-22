using MijnCapstoneProject.Dtos;

namespace MijnCapstoneProject.Services;

public interface IAuthService
{
    Task<bool> RegisterAsync(RegisterDto dto);
    Task<TokenDto?> LoginAsync(LoginDto dto);
}
