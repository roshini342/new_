using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using JobBoard.Models; // ApplicationUser namespace
using System.ComponentModel.DataAnnotations; // For [Required]
using System.Linq;
using System.Threading.Tasks;

namespace JobBoardAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly SignInManager<ApplicationUser> _signInManager;
        private readonly RoleManager<IdentityRole> _roleManager;

        public AuthController(
            UserManager<ApplicationUser> userManager,
            SignInManager<ApplicationUser> signInManager,
            RoleManager<IdentityRole> roleManager)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _roleManager = roleManager;
        }
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = new ApplicationUser
            {
                UserName = model.Email,
                Email = model.Email,
                FullName = model.FullName, // <-- add this
                Role = model.Role          // <-- add this
            };


            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                // Ensure the role exists
                if (!await _roleManager.RoleExistsAsync(model.Role))
                {
                    await _roleManager.CreateAsync(new IdentityRole(model.Role));
                }

                // Assign the role to the user
                var roleResult = await _userManager.AddToRoleAsync(user, model.Role);
                if (!roleResult.Succeeded)
                {
                    return BadRequest(new { errors = roleResult.Errors.Select(e => e.Description) });
                }

                return Ok(new
                {
                    message = "Registration successful",
                    userId = user.Id,       // <-- return the generated IdentityUser Id
                    fullName = user.FullName,
                    email = user.Email,
                    role = user.Role
                });
            }

            // Return all errors to the frontend
            return BadRequest(new { errors = result.Errors.Select(e => e.Description) });
        }


        [HttpPost("Login")]
        public async Task<IActionResult> Login([FromBody] LoginModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
                return Unauthorized("Invalid email or password");

            var result = await _signInManager.CheckPasswordSignInAsync(user, model.Password, false);
            if (!result.Succeeded)
                return Unauthorized("Invalid email or password");
            var roles = await _userManager.GetRolesAsync(user);

            // Check if the user actually has a role
            if (roles.Count == 0)
            {
                return BadRequest("User has no role assigned. Please contact admin.");
            }

            // Use the actual role
            var role = roles.First(); // returns JobSeeker, Employer, or Admin

            return Ok(new
            {
                message = "Login successful",
                userId = user.Id,
                fullName = user.FullName,
                email = user.Email,
                role = user.Role,
                emailConfirmed = user.EmailConfirmed
            });
        }

        // DTOs
        public class RegisterModel
        {
            [Required(ErrorMessage = "FullName is required")]
            public string FullName { get; set; }

            [Required(ErrorMessage = "Email is required")]
            [EmailAddress]
            public string Email { get; set; }

            [Required(ErrorMessage = "Password is required")]
            [MinLength(6)]
            public string Password { get; set; }

            [Required(ErrorMessage = "Role is required")]
            [RegularExpression("JobSeeker|Employer|Admin", ErrorMessage = "Invalid role")]
            public string Role { get; set; }
        }

        public class LoginModel
        {
            [Required(ErrorMessage = "Email is required")]
            [EmailAddress]
            public string Email { get; set; }

            [Required(ErrorMessage = "Password is required")]
            public string Password { get; set; }
        }
    }
}
