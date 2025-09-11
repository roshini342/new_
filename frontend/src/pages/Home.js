import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#007bff",
    color: "#fff",
    flexWrap: "wrap",
  },
  logo: { margin: 0 },
  links: { display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" },
  link: { color: "#fff", textDecoration: "none", fontWeight: "500" },
  profile: { display: "flex", alignItems: "center", gap: "10px" },
  logoutBtn: {
    padding: "5px 10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    background: "#ff4d4f",
    color: "#fff",
  },
};

function Home() {
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [name, setName] = useState(null);

  useEffect(() => {
    setRole(localStorage.getItem("role"));
    setName(localStorage.getItem("name") || localStorage.getItem("email"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    navigate("/login");
  };

  return (
    <div className="home-container">
     {/* Navbar */}
<nav style={styles.navbar}>
  <h2 style={styles.logo}>JobBoard</h2>
  <div style={styles.links}>
    <Link to="/" style={styles.link}>Home</Link>

    {/* Role-based Links */}
    {role === "JobSeeker" && (
      <>
        <Link to="/jobs" style={styles.link}>Job List</Link>
        <Link to="/my-applications" style={styles.link}>My Applications</Link>
      </>
    )}
    {role === "Employer" && (
      <Link to="/EmployerDashboard" style={styles.link}>Dashboard</Link>
    )}
    {role === "Admin" && (
      <Link to="/admin-dashboard" style={styles.link}>Admin</Link>
    )}

    {/* Not logged in */}
    {!role && (
      <>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/register" style={styles.link}>Register</Link>
      </>
    )}

    {/* Profile + Logout */}
    {role && (
      <div style={styles.profile}>
        <span>{name} ({role})</span>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>
    )}
  </div>
</nav>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="hero-content">
          <h1>Build Your Career With Us</h1>
          <p>Join our team and shape the future with innovative solutions.</p>
          <div className="hero-buttons">
            <button className="primary-btn">View Openings</button>
            <button className="secondary-btn">Learn More</button>
          </div>
        </div>
      </section>
    {/* Perks Section */}
      <section id="perks" className="perks">
        <div className="container">
          <p className="perks-subtitle">- Perks -</p>
          <h2 className="perks-title">Main Reasons Why You Should Work Here</h2>
          <p className="perks-desc">
            Being a part of Outer Web means enjoying every working day!
          </p>

          <div className="perks-grid">
            <div className="perk">
              <img src="https://cdn-icons-png.flaticon.com/512/3790/3790180.png" alt="Teamwork" />
              <h3>Teamwork</h3>
              <div className="perk-line"></div>
              <p>Our employees work in teams and share even the boldest ideas.</p>
            </div>
            <div className="perk">
              <img src="https://cdn-icons-png.flaticon.com/512/2541/2541988.png" alt="Room for New Ideas" />
              <h3>Room for New Ideas</h3>
              <div className="perk-line"></div>
              <p>We’re always ready to listen and discuss new initiatives.</p>
            </div>
            <div className="perk">
              <img src="https://cdn-icons-png.flaticon.com/512/3061/3061341.png" alt="Competitive Salary" />
              <h3>Competitive Salary</h3>
              <div className="perk-line"></div>
              <p>Get paid well for your skills! We offer competitive salary + benefits.</p>
            </div>
            <div className="perk">
              <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Personal Development" />
              <h3>Personal Development</h3>
              <div className="perk-line"></div>
              <p>We encourage you to study and cover your expenses on courses.</p>
            </div>
          </div>
        </div>
      </section>
         {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-content">
          <span className="benefits-label">- Benefits -</span>
          <h2>Feel and Do Your Best</h2>
          <h4>We really care about our employees.</h4>
          <p>
            Working in Outer Web, you get a range of benefits, resources, and
            expert guidance to help you to prioritize your well-being and find
            a work-life balance. The main benefits include:
          </p>
          <ul className="benefits-list">
            <li>
              <span className="check">✔</span> <b>Full healthcare coverage for you and your family;</b>
            </li>
            <li>
              <span className="check">✔</span> Wellbeing reimbursement (up to $500 every month);
            </li>
            <li>
              <span className="check">✔</span> Home office budget to make your home workplace comfortable;
            </li>
          </ul>
          <p>
            You also can get paid sick leaves, 28 vacation days per year,
            separate budgets on education, your hobbies, family time, and so
            on. Being a part of our team is beneficial and really exciting!
          </p>
          <button className="learn-more-btn">Learn More</button>
        </div>

       <div className="benefits-image">
  <img src="/stem.jpeg" alt="Benefits" />
</div>
</section>


      {/* Stats */}
      <section className="stats-section">
        <div className="stat">
          <h3>100+</h3>
          <p>Employees worldwide</p>
        </div>
        <div className="stat">
          <h3>12</h3>
          <p>Years of work</p>
        </div>
        <div className="stat">
          <h3>5</h3>
          <p>Offices around the world</p>
        </div>
        <div className="stat">
          <h3>1000+</h3>
          <p>Fascinating projects</p>
        </div>
      </section>
{/* Browse Vacancies Section */}
<section id="vacancies" className="vacancies">
  <div className="container">
    <h2 className="vacancies-title">Browse Vacancies by Category</h2>
    <p className="vacancies-subtitle">
      Are you passionate about doing your best work? We'd love to meet you!
    </p>

    <div className="vacancies-grid">
      {/* Web Development */}
      <div className="vacancy-card">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Web Development" />
        <p className="vacancy-count">7 vacancies</p>
        <h3>Web Development</h3>
        <p className="vacancy-desc">
          Full-Stack Developer, Front-End Developer, Back-End Developer.
        </p>
        <a href="/jobs/web-development" className="vacancy-link">More in category →</a>
      </div>

      {/* Design & Creative */}
      <div className="vacancy-card">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Design & Creative" />
        <p className="vacancy-count">5 vacancies</p>
        <h3>Design & Creative</h3>
        <p className="vacancy-desc">
          Web Designer, UI/UX Designer, Creative Designer, Art Director.
        </p>
        <a href="/jobs/design" className="vacancy-link">More in category →</a>
      </div>

      {/* Digital Marketing */}
      <div className="vacancy-card">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Digital Marketing" />
        <p className="vacancy-count">8 vacancies</p>
        <h3>Digital Marketing</h3>
        <p className="vacancy-desc">
          Social Media Manager, SEO Specialist, Content Marketer.
        </p>
        <a href="/jobs/digital-marketing" className="vacancy-link">More in category →</a>
      </div>
{/* Digital Marketing */}
      <div className="vacancy-card">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Digital Marketing" />
        <p className="vacancy-count">8 vacancies</p>
        <h3>Digital Marketing</h3>
        <p className="vacancy-desc">
          Social Media Manager, SEO Specialist, Content Marketer.
        </p>
        <a href="/jobs/digital-marketing" className="vacancy-link">More in category →</a>
      </div>
{/* Digital Marketing */}
      <div className="vacancy-card">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Digital Marketing" />
        <p className="vacancy-count">8 vacancies</p>
        <h3>Digital Marketing</h3>
        <p className="vacancy-desc">
          Social Media Manager, SEO Specialist, Content Marketer.
        </p>
        <a href="/jobs/digital-marketing" className="vacancy-link">More in category →</a>
      </div>

      {/* Mobile Development */}
      <div className="vacancy-card">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png" alt="Mobile Development" />
        <p className="vacancy-count">4 vacancies</p>
        <h3>Mobile Development</h3>
        <p className="vacancy-desc">
          JavaScript Application Developer, Senior Mobile Developer.
        </p>
        <a href="/jobs/mobile" className="vacancy-link">More in category →</a>
      </div>
    </div>

    {/* Explore More Button */}
    <div className="explore-more">
      <a href="/jobs" className="explore-btn">Explore More Jobs →</a>
    </div>
  </div>
</section>


      {/* About Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          We are a forward-thinking company dedicated to fostering innovation
          and excellence. Our mission is to create opportunities for growth and
          success while delivering top-notch solutions to our clients.
        </p>
      </section>

   {/* Footer */}
<footer className="footer">
  <div className="footer-container">
    {/* Contact Section */}
    <div className="footer-section">
      <h4>💬 Chat With Sales</h4>
      <p>📞 (123) 456-7890</p>
      <p>✉️ info@example.com</p>
    </div>

    {/* Solutions */}
    <div className="footer-section">
      <h4>Solutions</h4>
      <ul>
        <li>Managed Hosting</li>
        <li>Agencies</li>
        <li>Small & Medium Businesses</li>
        <li>Professionals</li>
        <li>High-Traffic Websites</li>
      </ul>
    </div>

    {/* Company */}
    <div className="footer-section">
      <h4>Company</h4>
      <ul>
        <li>About Us</li>
        <li>Careers</li>
        <li>Customer Stories</li>
        <li>Legal</li>
        <li>Press Kit</li>
      </ul>
    </div>

    {/* Resources */}
    <div className="footer-section">
      <h4>Resources</h4>
      <ul>
        <li>Blog</li>
        <li>Knowledge Base</li>
        <li>Customer Reviews</li>
        <li>Affiliate Program</li>
        <li>Strategic Partners</li>
      </ul>
    </div>

    {/* Social */}
    <div className="footer-section social">
      <h4>Follow Us</h4>
      <p>🔗 Facebook</p>
      <p>🔗 Twitter</p>
      <p>🔗 Instagram</p>
      <p>🔗 YouTube</p>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2025 Careers Page. All rights reserved.</p>
    <p>Powered by React</p>
  </div>
</footer>


    </div>
  );
}

export default Home;
