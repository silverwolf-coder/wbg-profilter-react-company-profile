import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import bannerImage from "./image/banner-placeholder.jpg";
import project1Img from './image/hospital.jpg';
import project2Img from './image/factory.jpg';
import project3Img from './image/residential.jpg';
import serviceimg1 from './image/instalation.png';
import serviceimg2 from './image/maintenance.png';
import serviceimg3 from './image/consultation.jpg';


function HomePage() {
  const [types, setTypes] = useState([]);
  const navigate = useNavigate();

  const services = [
  {
    title: "Installation",
    img: serviceimg1, // put your own path or import
  },
  {
    title: "Maintenance",
    img: serviceimg2,
  },
  {
    title: "Consultation",
    img: serviceimg3,
  }
];

  const projects = [
  {
    name: "Hospital RO System",
    image: project1Img,
  },
  {
    name: "Factory Filter Upgrade",
    image: project2Img,
  },
  {
    name: "Residential Setup",
    image: project3Img,
  }
];

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/tipe-produk")
      .then((res) => res.json())
      .then(setTypes);
  }, []);

  

  // ... Add other state/effects for testimonials, contact, etc.

const [testimoniList, setTestimoniList] = useState([]);
  const [contact, setContact] = useState({ nama: "", pesan: "" });
  const [submitStatus, setSubmitStatus] = useState("");

  // Fetch testimonials
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/testimoni")
      .then((res) => res.json())
      .then((data) => setTestimoniList(data));
  }, []);

  // Contact form change
  const handleContactChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  // Contact form submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus("Submitting...");
    fetch("http://127.0.0.1:8000/api/testimoni", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(contact),
    })
      .then((res) => res.json())
      .then((data) => {
        setSubmitStatus("Thank you for your comment!");
        setContact({ nama: "", pesan: "" });
        // Optionally refresh testimonials
        fetch("http://127.0.0.1:8000/api/testimoni")
          .then((res) => res.json())
          .then((data) => setTestimoniList(data));
      })
      .catch(() => setSubmitStatus("Submission failed, please try again."));
  };

  // ...rest of your code (products, etc)

  return (
    <div className="app">
      {/* Header, Hero, etc. */}
       <header className="header">
        <div className="header-inner">
          <h1 className="logo">Pro Filter Indonesia</h1>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

     <section
        style={{
          width: "100%",
          minHeight: "400px",
          background: `linear-gradient(120deg, #e4f5ff 0%, #bfe6ff 100%)`,
          backgroundImage: `url(${bannerImage}), linear-gradient(120deg, #e4f5ff 0%, #bfe6ff 100%)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 20px"
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.8)",
            borderRadius: 16,
            padding: "32px 32px 42px 32px",
            maxWidth: 700,
            width: "100%",
            margin: "auto",
            textAlign: "center",
            boxShadow: "0 4px 20px #b0daf622"
          }}
        >
          <h1 style={{ fontSize: "2.7rem", fontWeight: 800, color: "#193b65", marginBottom: 24 }}>
            Trusted Water Filtration Solutions
          </h1>
          <p style={{ color: "#1d3350", fontSize: 22, marginBottom: 38 }}>
            Providing industrial and residential water filtration systems tailored to your needs — reliable, affordable, and efficient.
          </p>
          <button
            style={{
              background: "#00a6e9",
              color: "#fff",
              border: "none",
              fontWeight: 700,
              borderRadius: 24,
              padding: "16px 36px",
              fontSize: 20,
              cursor: "pointer",
              boxShadow: "0 2px 16px #69cfff55"
            }}
          >
            View Products
          </button>
        </div>
      </section>


      {/* Products Section */}
      <section id="products" className="section">
        <div className="container">
          <h3 className="section-title">Our Products</h3>
          <div className="grid">
            {types.length === 0 ? (
              <p>Loading...</p>
            ) : (
              types.map((type, idx) => (
                <div
                  key={idx}
                  className="card"
                  style={{ cursor: "pointer" }}
                 onClick={() =>
                    navigate(`/products/type/${type.id}?name=${encodeURIComponent(type.nama_produk)}`)
                }
                >
                  <div className="card-content">
                    <h4>{type.nama_produk}</h4>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
      {/* ...Testimonials, Contact, Footer... */}

    <section id="services" className="section">
        <div className="container">
          <h3 className="section-title">Our Services</h3>
          <div className="grid">
                 {services.map((service, i) => (
                   <div key={i} className="card">
                    <img src={service.img} alt={service.title} className="card-img" />
                  <h4>{service.title}</h4>
                <p>
                  Expert {service.title.toLowerCase()} for all types of water filtration systems.
                  </p>
               </div>
            ))}
        </div>
        </div>
      </section>

       <section id="projects" className="section">
        <div className="container">
          <h3 className="section-title">Featured Projects</h3>
          <div className="grid">
            {projects.map((project, idx) => (
              <div key={idx} className="card">
                <img src={project.image} className="card-image" alt={project.name} />
               <div className="card-content">
               <h4>{project.name}</h4>
              <p>Custom water filtration installation completed on schedule.</p>
              </div>
            </div>
           ))}
          </div>
        </div>
      </section>

      <section className="section" id="testimoni">
  <div className="container">
    <h3 className="section-title">Latest Testimonials</h3>
    <div className="testimoni-list">
      {testimoniList.length === 0 ? (
        <p>No testimonials yet.</p>
      ) : (
        testimoniList.map((item, idx) => (
          <div key={idx} className="testimoni-card">
            <div className="testimoni-name">{item.nama}</div>
            <div className="testimoni-message">"{item.pesan}"</div>
            <div className="testimoni-date">
              {item.created_at ? new Date(item.created_at).toLocaleString() : ""}
            </div>
          </div>
        ))
      )}
    </div>
  </div>
</section>

<section id="contact" className="section">
        <div className="container text-center">
          <h3 className="section-title">Get in Touch</h3>
          <p>Need help or have a custom request? Send us a message.</p>
          <form className="form" onSubmit={handleContactSubmit}>
            <input
              type="text"
              name="nama"
              value={contact.nama}
              onChange={handleContactChange}
              placeholder="Your Name"
              required
            />
            <textarea
              name="pesan"
              value={contact.pesan}
              onChange={handleContactChange}
              placeholder="Your Message"
              required
            />
            <button type="submit">Send Message</button>
          </form>
          {submitStatus && <p>{submitStatus}</p>}
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2025 Pro Filter Indonesia. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default HomePage;
