using JobBoard.Models;
using JobBoardAPI.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Emit;

namespace JobBoard.Data
{
    public class AppDbContext : IdentityDbContext<ApplicationUser>
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Map entities to exact table names (lowercase)
            builder.Entity<JobPost>().ToTable("jobposts");
            builder.Entity<JobApplication>()
                .Ignore(j => j.ApplicantName);
            builder.Entity<JobApplication>()
                .HasOne(j => j.Applicant)     // navigation property
                .WithMany()                   // no collection on ApplicationUser
                .HasForeignKey(j => j.ApplicantId) 
                .OnDelete(DeleteBehavior.Restrict); // restrict instead of cascade
        }

        public DbSet<JobPost> JobPosts { get; set; }
        public DbSet<JobApplication> JobApplications { get; set; }
    }
}
