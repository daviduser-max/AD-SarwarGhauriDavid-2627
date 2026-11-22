using Microsoft.AspNetCore.Identity;
using MijnCapstoneProject.Models;

namespace MijnCapstoneProject.Data;

public static class DbInitializer
{
    public static void Seed(AppDbContext context)
    {
        if (context.Courses.Any())
        {
            return;
        }

        var csharp = new Course
        {
            Name = "C# voor beginners",
            Capacity = 15,
            StartDate = DateTime.UtcNow.AddDays(7),
            Level = "Beginner"
        };
        csharp.Enrollments.Add(new Enrollment { ParticipantName = "Anke Peeters", EnrolledAt = DateTime.UtcNow });
        csharp.Enrollments.Add(new Enrollment { ParticipantName = "Youssef El Amrani", EnrolledAt = DateTime.UtcNow });

        var react = new Course
        {
            Name = "Webdevelopment met React",
            Capacity = 12,
            StartDate = DateTime.UtcNow.AddDays(14),
            Level = "Intermediate"
        };

        var cloud = new Course
        {
            Name = "Cloud & DevOps",
            Capacity = 10,
            StartDate = DateTime.UtcNow.AddDays(21),
            Level = "Advanced"
        };

        var databanken = new Course
        {
            Name = "Databanken in de praktijk",
            Capacity = 2,
            StartDate = DateTime.UtcNow.AddDays(28),
            Level = "Beginner"
        };
        databanken.Enrollments.Add(new Enrollment { ParticipantName = "Marie Claes", EnrolledAt = DateTime.UtcNow });
        databanken.Enrollments.Add(new Enrollment { ParticipantName = "Tom Willems", EnrolledAt = DateTime.UtcNow });

        context.Courses.AddRange(csharp, react, cloud, databanken);

        // Seed initial admin user if none exists
        if (!context.Users.Any())
        {
            var hasher = new PasswordHasher<User>();
            var defaultUser = new User
            {
                Username = "admin"
            };
            defaultUser.PasswordHash = hasher.HashPassword(defaultUser, "Admin123!");
            context.Users.Add(defaultUser);
        }

        context.SaveChanges();
    }
}
