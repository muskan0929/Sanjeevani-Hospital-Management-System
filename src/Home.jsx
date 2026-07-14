import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("home");
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/doctors/public")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDoctors(data);
        }
      })
      .catch((error) => {
        console.log("Doctor Error:", error);
      });
  }, []);

  return (
    <div className="home-page">
      <nav className="home-navbar">
        <div className="home-logo">
          🏥 SANJEEVANI HOSPITAL
        </div>

        <div className="home-links">
          <a onClick={() => setActivePage("home")}>Home</a>

          <a onClick={() => setActivePage("about")}>
            About
          </a>

          <a onClick={() => setActivePage("services")}>
            Services
          </a>

          <a onClick={() => setActivePage("doctors")}>
            Doctors
          </a>

          <a onClick={() => setActivePage("contact")}>
            Contact
          </a>

          <button
            className="home-login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </nav>

      {activePage === "home" && (
        <section className="home-hero">
          <div className="home-hero-content">
            <h1>
              Your Health,
              <br />
              Our Priority
            </h1>

            <p>
              Welcome to Sanjeevani Hospital. Modern healthcare,
              <br />
              expert doctors and 24×7 emergency services.
            </p>
          </div>

          <div className="home-hero-image">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200"
              alt="Hospital"
            />
          </div>
        </section>
      )}

      {activePage === "about" && (
  <section className="about-page">
    <div className="about-image">
      <img
        src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200"
        alt="Sanjeevani Hospital"
      />
    </div>

    <div className="about-content">
      <h2>About Sanjeevani Hospital</h2>

      <p>
        Sanjeevani Hospital is one of the leading healthcare
        institutions dedicated to providing high-quality medical
        services with compassion, innovation, and excellence.
      </p>

      <p>
        Established with the vision of delivering affordable and
        world-class healthcare, our hospital combines advanced medical
        technology with experienced doctors, skilled nurses, and
        dedicated healthcare professionals.
      </p>

      <p>
        We offer a wide range of medical services including Cardiology,
        Neurology, Orthopedics, Emergency Care, Pediatrics, General
        Medicine, Diagnostic Services, Pharmacy, and modern patient
        care facilities.
      </p>

      <p>
        Our mission is to provide safe, reliable, and patient-centered
        healthcare while maintaining the highest standards of medical
        excellence.
      </p>
    </div>
  </section>
)}

      {activePage === "services" && (
        <section className="home-section services-section">
          <h2>Our Services</h2>

          <div className="home-service-grid">
            <div className="home-service-card">
              🚑 Emergency Care
            </div>

            <div className="home-service-card">
              🩺 Expert Doctors
            </div>

            <div className="home-service-card">
              💊 Pharmacy
            </div>

            <div className="home-service-card">
              🛏️ Rooms & Beds
            </div>
          </div>
        </section>
      )}

      {activePage === "doctors" && (
        <section className="home-section">
          <h2>Our Doctors</h2>

          <div className="home-service-grid">
            {doctors.map((doctor) => (
              <div
                className="home-service-card"
                key={doctor.id}
              >
                <h3>👨‍⚕️ {doctor.name}</h3>

                <p>{doctor.specialization}</p>

                <p>
                  Experience: {doctor.experience} Years
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activePage === "contact" && (
        <section className="home-section contact-section">
          <h2>Contact Us</h2>

          <p>📞 +91 9876543210</p>
          <p>✉️ sanjeevanihospital@gmail.com</p>
          <p>📍 Gaya, Bihar</p>
        </section>
      )}
    </div>
  );
}

export default Home;