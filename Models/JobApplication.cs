using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace JobBoard.Models
{
    // match table name
    public class JobApplication
    {
        [Key]
        public int Id { get; set; }

        [ForeignKey(nameof(JobPost))]
        public int JobPostId { get; set; }

        [ForeignKey(nameof(Applicant))]
        public string? ApplicantId { get; set; }

        public string Status { get; set; } = "Pending";

        // Navigation Properties
        public JobPost JobPost { get; set; }
        public ApplicationUser? Applicant { get; set; }

        // Derived / NotMapped properties
        [NotMapped]
        public string JobTitle => JobPost?.Title ?? "";

        [NotMapped] // Prevent EF from mapping this column
        public string ApplicantName => Applicant?.UserName ?? "";

    }
}
