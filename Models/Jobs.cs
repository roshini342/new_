using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace JobBoard.Models
{
    public class Job
    {
        public int Id { get; set; }

        [Required]
        public string Title { get; set; }

        public string? Location { get; set; }

        public string? Category { get; set; }

        public string? JobType { get; set; }

        public decimal Salary { get; set; }

        public DateTime PostedDate { get; set; } = DateTime.UtcNow;

        // Navigation property
        public ICollection<JobApplication> Applications { get; set; }
    }
}
