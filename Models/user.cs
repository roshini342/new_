using System.ComponentModel.DataAnnotations;

namespace JobBoardAPI.Models
{
    public class user
    {
        public int Id { get; set; }

        [Required, EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Password { get; set; } // Store hashed in real apps

        [Required]
        public string Role { get; set; } // Admin, JobSeeker, Employer
    }
}
