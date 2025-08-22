using JobBoard.Data;
using JobBoard.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobBoard.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JobPostController : ControllerBase
    {
        private readonly AppDbContext _context;

        public JobPostController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/JobPost
        [HttpGet]
        public async Task<ActionResult<IEnumerable<JobPost>>> GetJobs()
        {
            return await _context.JobPosts.ToListAsync();
        }

        // GET: api/JobPost/5
        [HttpGet("{id}")]
        public async Task<ActionResult<JobPost>> GetJob(int id)
        {
            var job = await _context.JobPosts.FindAsync(id);
            if (job == null) return NotFound();
            return job;
        }

        // GET: api/JobPost/employer/5
        [HttpGet("employer/{employerId}")]
        public async Task<ActionResult<IEnumerable<JobPost>>> GetJobsByEmployer(string employerId)
        {
            return await _context.JobPosts
                                 .Where(j => j.EmployerId == employerId)
                                 .ToListAsync();
        }

        [HttpGet("test")]
        public IActionResult Test() => Ok("✅ JobPost API is working!");
        [HttpPost]
        public async Task<IActionResult> PostJob([FromBody] JobPost jobPost)
        {
            if (jobPost == null)
            {
                return BadRequest(new { message = "Invalid job data" });
            }

            try
            {
                _context.JobPosts.Add(jobPost);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Job posted successfully",
                    jobId = jobPost.Id,
                    employerId = jobPost.EmployerId
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error saving job", error = ex.Message });
            }
        }


        // PUT: api/JobPost/5
        // PUT: api/JobPost/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateJob(int id, JobPost job)
        {
            if (id != job.Id) return BadRequest(new { message = "Mismatched job ID" });

            _context.Entry(job).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Job updated successfully", job });
        }

        // DELETE: api/JobPost/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteJob(int id)
        {
            var job = await _context.JobPosts.FindAsync(id);
            if (job == null) return NotFound(new { message = "Job not found" });

            _context.JobPosts.Remove(job);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Job deleted successfully", jobId = id });
        }

    }
}
