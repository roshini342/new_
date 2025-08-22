using JobBoard.Data;
using JobBoard.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobBoard.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JobApplicationController : ControllerBase
    {
        private readonly AppDbContext _context;

        public JobApplicationController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/JobApplication
        [HttpGet]
        public async Task<ActionResult<IEnumerable<JobApplication>>> GetApplications()
        {
            return await _context.JobApplications
                                 .Include(a => a.JobPost)
                                 .Include(a => a.Applicant)
                                 .ToListAsync();
        }



        [HttpGet("{id}")]
        public async Task<ActionResult<JobApplication>> GetApplication(int id)
        {
            var app = await _context.JobApplications
                                    .Include(a => a.JobPost)
                                    .Include(a => a.Applicant)
                                    .FirstOrDefaultAsync(a => a.Id == id);

            if (app == null)
                return NotFound();

            return app;
        }


        // POST: api/JobApplication
        [HttpPost]
        public async Task<ActionResult<JobApplication>> CreateApplication(JobApplication application)
        {
            if (!await _context.JobPosts.AnyAsync(j => j.Id == application.JobPostId))
                return BadRequest("Invalid JobPostId — job post not found.");

            var applicant = await _context.Users.FindAsync(application.ApplicantId);
            if (applicant == null)
                return BadRequest("Invalid ApplicantId — user not found.");

            _context.JobApplications.Add(application);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetApplication), new { id = application.Id }, application);
        }

        // PUT: api/JobApplication/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateApplication(int id, JobApplication application)
        {
            if (id != application.Id)
                return BadRequest();

            _context.Entry(application).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/JobApplication/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteApplication(int id)
        {
            var application = await _context.JobApplications.FindAsync(id);
            if (application == null)
                return NotFound();

            _context.JobApplications.Remove(application);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpGet("test")]
        public IActionResult Test() => Ok("✅ JobApplication API is working!");
    }
}
