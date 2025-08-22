using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobBoard.Migrations
{
    /// <inheritdoc />
    public partial class SyncJobApplication : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_JobApplications_AspNetUsers_ApplicantId",
                table: "JobApplications");

            migrationBuilder.DropForeignKey(
                name: "FK_JobApplications_JobPosts_JobPostId",
                table: "JobApplications");

            migrationBuilder.DropForeignKey(
                name: "FK_JobPosts_AspNetUsers_EmployerId",
                table: "JobPosts");

            migrationBuilder.DropPrimaryKey(
                name: "PK_JobPosts",
                table: "JobPosts");

            migrationBuilder.DropPrimaryKey(
                name: "PK_JobApplications",
                table: "JobApplications");

            migrationBuilder.RenameTable(
                name: "JobPosts",
                newName: "jobposts");

            migrationBuilder.RenameTable(
                name: "JobApplications",
                newName: "jobapplications");

            migrationBuilder.RenameIndex(
                name: "IX_JobPosts_EmployerId",
                table: "jobposts",
                newName: "IX_jobposts_EmployerId");

            migrationBuilder.RenameIndex(
                name: "IX_JobApplications_JobPostId",
                table: "jobapplications",
                newName: "IX_jobapplications_JobPostId");

            migrationBuilder.RenameIndex(
                name: "IX_JobApplications_ApplicantId",
                table: "jobapplications",
                newName: "IX_jobapplications_ApplicantId");

            migrationBuilder.AddColumn<string>(
                name: "Role",
                table: "AspNetUsers",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddPrimaryKey(
                name: "PK_jobposts",
                table: "jobposts",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_jobapplications",
                table: "jobapplications",
                column: "Id");

            migrationBuilder.CreateTable(
                name: "users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    Email = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Password = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Role = table.Column<string>(type: "longtext", nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_users", x => x.Id);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddForeignKey(
                name: "FK_jobapplications_AspNetUsers_ApplicantId",
                table: "jobapplications",
                column: "ApplicantId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_jobapplications_jobposts_JobPostId",
                table: "jobapplications",
                column: "JobPostId",
                principalTable: "jobposts",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_jobposts_AspNetUsers_EmployerId",
                table: "jobposts",
                column: "EmployerId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_jobapplications_AspNetUsers_ApplicantId",
                table: "jobapplications");

            migrationBuilder.DropForeignKey(
                name: "FK_jobapplications_jobposts_JobPostId",
                table: "jobapplications");

            migrationBuilder.DropForeignKey(
                name: "FK_jobposts_AspNetUsers_EmployerId",
                table: "jobposts");

            migrationBuilder.DropTable(
                name: "users");

            migrationBuilder.DropPrimaryKey(
                name: "PK_jobposts",
                table: "jobposts");

            migrationBuilder.DropPrimaryKey(
                name: "PK_jobapplications",
                table: "jobapplications");

            migrationBuilder.DropColumn(
                name: "Role",
                table: "AspNetUsers");

            migrationBuilder.RenameTable(
                name: "jobposts",
                newName: "JobPosts");

            migrationBuilder.RenameTable(
                name: "jobapplications",
                newName: "JobApplications");

            migrationBuilder.RenameIndex(
                name: "IX_jobposts_EmployerId",
                table: "JobPosts",
                newName: "IX_JobPosts_EmployerId");

            migrationBuilder.RenameIndex(
                name: "IX_jobapplications_JobPostId",
                table: "JobApplications",
                newName: "IX_JobApplications_JobPostId");

            migrationBuilder.RenameIndex(
                name: "IX_jobapplications_ApplicantId",
                table: "JobApplications",
                newName: "IX_JobApplications_ApplicantId");

            migrationBuilder.AddPrimaryKey(
                name: "PK_JobPosts",
                table: "JobPosts",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_JobApplications",
                table: "JobApplications",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_JobApplications_AspNetUsers_ApplicantId",
                table: "JobApplications",
                column: "ApplicantId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_JobApplications_JobPosts_JobPostId",
                table: "JobApplications",
                column: "JobPostId",
                principalTable: "JobPosts",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_JobPosts_AspNetUsers_EmployerId",
                table: "JobPosts",
                column: "EmployerId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
