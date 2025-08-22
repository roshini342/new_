using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobBoard.Migrations
{
    /// <inheritdoc />
    public partial class AddStatusToJobApplications : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            //migrationBuilder.AddColumn<string>(
            //    name: "CoverLetter",
            //    table: "JobApplications",
            //    type: "varchar(500)",
            //    maxLength: 500,
            //    nullable: false,
            //    defaultValue: "")
            //    .Annotation("MySql:CharSet", "utf8mb4");

            //migrationBuilder.AddColumn<string>(
            //    name: "ResumeLink",
            //    table: "JobApplications",
            //    type: "varchar(250)",
            //    maxLength: 250,
            //    nullable: false,
            //    defaultValue: "")
            //    .Annotation("MySql:CharSet", "utf8mb4");

        //    migrationBuilder.AddColumn<string>(
        //        name: "Status",
        //        table: "JobApplications",
        //        type: "varchar(50)",
        //        maxLength: 50,
        //        nullable: false,
        //        defaultValue: "")
        //        .Annotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CoverLetter",
                table: "JobApplications");

            migrationBuilder.DropColumn(
                name: "ResumeLink",
                table: "JobApplications");

            migrationBuilder.DropColumn(
                name: "Status",
                table: "JobApplications");
        }
    }
}
