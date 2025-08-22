using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace JobBoard.Models
{
    [Table("jobposts")]  // Match your exact DB table name
    public class JobPost
    {
        [Key]
        public int Id { get; set; }  // Primary key column in DB should be 'Id'

        [Required]
        public string Title { get; set; } = "";

        [Required]
        public string Description { get; set; } = "";

        [Required]
        public string CompanyName { get; set; } = "";

        [Required]
        public string Location { get; set; } = "";

        [ForeignKey(nameof(Employer))]
        public string? EmployerId { get; set; } 

        public ApplicationUser? Employer { get; set; }
    }
}
