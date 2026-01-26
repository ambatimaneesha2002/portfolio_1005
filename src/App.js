import { useState, useRef, useEffect } from 'react';
import './App.css';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const configJson = require('./portfolioContentConfig.json');

const { projectListArr, iconLinkList, educationListArr, skills, publicationsListArr } = configJson;

const experiencesListArr = [
  {
    company: "Gradskey Technologies",
    role: "SDE Intern",
    period: "July 2025 - Present",
    description: "Working on cutting-edge software development projects."
  },
  {
    company: "Equip9 – Equipment Rental, Hiring & Resale Marketplace",
    role: "Full Stack Developer",
    period: "April 2025 - June 2025",
    description: "Developed full-stack web applications for equipment marketplace."
  },
  {
    company: "The Tann Mann Gaadi Foundation",
    role: "React JS Developer",
    period: "September 2023 - December 2023",
    description: "Built interactive React applications for the foundation."
  },
  {
    company: "College of Military Engineering",
    role: "Image Processing Intern",
    period: "August 2023",
    description: "Worked on computer vision and image processing projects."
  },
  {
    company: "_VOIS Innovation Marathon",
    role: "Winner of Virtual Mini Internship",
    period: "June 2022 - October 2022",
    description: "Won the innovation marathon with innovative solutions."
  },
];

const servicesData = [
  {
    icon: "💻",
    title: "Full Stack Development",
    description: "Building robust and scalable web applications using modern technologies like React, Node.js, and MongoDB."
  },
  {
    icon: "📱",
    title: "Frontend Development",
    description: "Creating stunning, responsive user interfaces with React, Next.js, and modern CSS frameworks."
  },
  {
    icon: "⚙️",
    title: "Backend Development",
    description: "Developing secure and efficient server-side applications with Node.js, Express, and databases."
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Designing intuitive and beautiful user experiences that drive engagement and satisfaction."
  },
  {
    icon: "📊",
    title: "Data Visualization",
    description: "Creating interactive dashboards and data visualizations to help understand complex data."
  },
  {
    icon: "🔧",
    title: "API Development",
    description: "Building RESTful and GraphQL APIs that power modern web applications."
  }
];

const faqData = [
  {
    question: "What technologies do you specialize in?",
    answer: "I specialize in React, Node.js, Express, MongoDB, PostgreSQL, Next.js, and various modern web technologies."
  },
  {
    question: "Are you available for freelance projects?",
    answer: "Yes, I am open to freelance opportunities and exciting projects both in India and abroad."
  },
  {
    question: "What is your development process?",
    answer: "I follow agile methodologies with clear communication, regular updates, and iterative development to ensure project success."
  },
  {
    question: "Do you provide maintenance and support?",
    answer: "Yes, I offer ongoing maintenance and support for all projects to ensure they remain up-to-date and functional."
  },
];

function App() {
  const [errors, setErrors] = useState({});
  const [activeNav, setActiveNav] = useState('home');
  const [openFaq, setOpenFaq] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const formRef = useRef();

  const SERVICE_ID = 'service_q1dfvyf';
  const TEMPLATE_ID = 'template_ekuvbwm';
  const PUBLIC_KEY = 'IGn9HDE3zYGPnsn79';

  useEffect(() => {
    emailjs.init(PUBLIC_KEY);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
          setActiveNav(section.id);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const validateForm = () => {
    const form = formRef.current;
    const errors = {};
    if (!form.user_name.value.trim()) errors.name = "Name is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.user_email.value.trim()) errors.email = "Email is required";
    else if (!emailRegex.test(form.user_email.value)) errors.email = "Invalid email";
    if (!form.message.value.trim()) errors.message = "Message is required";
    return errors;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    setErrors(formErrors);
    if (Object.keys(formErrors).length === 0) {
      setIsSending(true);
      console.log('Sending form data:', {
        name: formRef.current.user_name.value,
        email: formRef.current.user_email.value,
        message: formRef.current.message.value
      });
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
        .then(() => {
          toast.success('Message sent successfully!', { position: "bottom-right", theme: "dark" });
          setErrors({});
          formRef.current.reset();
          setIsSending(false);
        }, (error) => {
          console.error('EmailJS Error:', error);
          toast.error('Error sending message. Please try again.', { position: "bottom-right", theme: "dark" });
          setIsSending(false);
        });
    }
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">M</span>
            <span className="logo-text">aneesha</span>
          </div>
          <ul className="nav-links">
            {['home', 'services', 'projects', 'publications', 'experience', 'about', 'contact'].map(item => (
              <li key={item}>
                <button
                  className={activeNav === item ? 'active' : ''}
                  onClick={() => scrollToSection(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              </li>
            ))}
          </ul>
          <a href={configJson.cv} target="_blank" rel="noreferrer" className="btn-primary">
            Download CV
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="text-gradient">Digital Solutions</span>
              <span className="text-white"> That</span>
              <br />
              <span className="text-white">Drive </span>
              <span className="text-accent">Success</span>
            </h1>
            <p className="hero-description">
              Hi, I'm Ambati Maneesha, a passionate Full Stack Developer based in Pune, India. 
              I specialize in creating dynamic, high-performance web applications that deliver 
              exceptional user experiences.
            </p>
            <p className="hero-tagline">Unlock Your Digital Potential Today</p>
            <div className="hero-buttons">
              <button onClick={() => scrollToSection('contact')} className="btn-primary">
                Get Started
              </button>
              <button onClick={() => scrollToSection('projects')} className="btn-secondary">
                View Projects
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-3d-text">
              <span>M</span>
            </div>
          </div>
        </div>
        
        {/* Reasons Section */}
        <div className="reasons-section">
          <h2 className="section-title">
            Reasons to Choose <span className="text-gradient">Maneesha</span> for
          </h2>
          <p className="section-subtitle text-gradient">Your Digital Journey</p>
          <p className="section-description">
            Partnering with me offers a multitude of advantages. Experience increased brand visibility, 
            improved customer engagement, and higher ROI. My tailored solutions are designed to meet 
            your unique business needs, ensuring lasting success.
          </p>
          
          <div className="features-grid">
            {[
              { icon: "✨", title: "Expertise That Drives Results", desc: "Years of experience and expertise to deliver exceptional results." },
              { icon: "🎯", title: "Tailored Solutions", desc: "We understand that every business is unique. That's why our solutions are customized." },
              { icon: "💎", title: "Cutting-Edge Development", desc: "Leave a lasting impression with top-notch web development services." },
              { icon: "📱", title: "Mobile-First Approach", desc: "In today's mobile-centric world, we prioritise mobile-first design." },
              { icon: "📈", title: "Modern Technologies", desc: "Using data-driven technologies to target the right audience with precision." },
              { icon: "🔍", title: "Best Practices", desc: "Boost your online visibility with expert software engineering practices." }
            ].map((feature, idx) => (
              <div key={idx} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <button className="learn-more">Learn More →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <h2 className="section-title">Our <span className="text-gradient">Services</span></h2>
        <p className="section-description">
          My comprehensive range of services includes web design, mobile app development, 
          backend systems, and more. Whether you're a startup or an established enterprise, 
          I craft solutions that drive results.
        </p>
        
        <div className="services-grid">
          {servicesData.map((service, idx) => (
            <div key={idx} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="learn-more">Learn More →</button>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <h2 className="section-title">My <span className="text-gradient">Works</span></h2>
        <p className="section-description">
          Witness the brilliance of my previous projects. My portfolio showcases the successful 
          collaborations I've had with diverse clients across various industries. Let my work speak for itself.
        </p>
        
        <div className="projects-grid">
          {projectListArr.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-image">
                <img src={project.img || 'placeholder-image.png'} alt={project.name} />
                <div className="project-overlay">
                  <a href={project.liveLink || project.githubLink} target="_blank" rel="noreferrer">
                    View Project Details →
                  </a>
                </div>
              </div>
              <div className="project-info">
                <div className="project-header">
                  <h3>{project.name}</h3>
                  <span className="project-date">{project.completed ? 'Completed' : 'In Progress'}</span>
                </div>
                <p className="project-category">Category: {project.toolsUsed?.join(', ')}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="project-link">
                      Live Demo ↗
                    </a>
                  )}
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="project-link">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="btn-secondary view-all">View All Projects →</button>
      </section>

      {/* Publications Section */}
      <section id="publications" className="publications-section">
        <h2 className="section-title">Research <span className="text-gradient">Publications</span></h2>
        <p className="section-description">
          Published research work in the field of computer vision, machine learning, and software engineering.
        </p>
        
        <div className="publications-container">
          {publicationsListArr.map((pub, idx) => (
            <div key={idx} className="publication-card">
              <div className="pub-icon">📄</div>
              <div className="pub-content">
                <h3 className="pub-title">{pub.title}</h3>
                <p className="pub-authors">{pub.authors}</p>
                <p className="pub-journal">
                  <span className="journal-name">{pub.journal}</span>
                  {pub.volume && <span className="pub-meta"> • {pub.volume}</span>}
                  {pub.year && <span className="pub-meta"> • {pub.year}</span>}
                </p>
                {pub.abstract && (
                  <p className="pub-abstract">{pub.abstract}</p>
                )}
                <div className="pub-footer">
                  {pub.doi && <span className="pub-doi">DOI: {pub.doi}</span>}
                  {pub.pdfLink && (
                    <a 
                      href={pub.pdfLink} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="pub-link"
                    >
                      View PDF ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <h2 className="section-title">My <span className="text-gradient">Experience</span></h2>
        <p className="section-description">
          Professional journey through various roles and organizations, building expertise in software development.
        </p>
        
        <div className="experience-timeline">
          {experiencesListArr.map((exp, idx) => (
            <div key={idx} className="experience-card">
              <div className="exp-icon">💼</div>
              <div className="exp-content">
                <h3>{exp.company}</h3>
                <p className="exp-role">{exp.role}</p>
                <p className="exp-period">{exp.period}</p>
                <p className="exp-desc">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education-section">
        <h2 className="section-title">My <span className="text-gradient">Education</span></h2>
        
        <div className="education-grid">
          {educationListArr.map((edu, idx) => (
            <div key={idx} className="education-card">
              <div className="edu-image">
                <img src={edu.img || 'placeholder-image.png'} alt={edu.name} />
              </div>
              <div className="edu-content">
                <h3>{edu.name}</h3>
                <p className="edu-place">{edu.place}</p>
                <p className="edu-year">{edu['completed-Year']}</p>
                <span className={`edu-status ${edu.completed ? 'completed' : 'ongoing'}`}>
                  {edu.completed ? 'Completed' : 'Ongoing'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About/Skills Section */}
      <section id="about" className="about-section">
        <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              Hello! I'm Ambati Maneesha, a passionate Full Stack Web Developer based in Pune, India. 
              With a strong foundation in both front-end and back-end technologies, I specialize in 
              creating dynamic, high-performance web applications.
            </p>
            <p>
              I hold a Bachelor of Engineering in Information Technology from Army Institute of Technology. 
              I am constantly exploring new technologies and methodologies to stay ahead in the rapidly 
              evolving tech landscape.
            </p>
          </div>
          
          <div className="skills-section">
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              {skills.map((skill, idx) => (
                <span key={idx} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq-section">
        <h2 className="section-title">Frequently <span className="text-gradient">Asked Questions</span></h2>
        <p className="section-description">
          Got questions? I've got answers. Check out the frequently asked questions section to find 
          valuable insights into my processes, pricing, and more.
        </p>
        
        <div className="faq-container">
          {faqData.map((faq, idx) => (
            <div 
              key={idx} 
              className={`faq-item ${openFaq === idx ? 'open' : ''}`}
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
            >
              <div className="faq-question">
                <span>{faq.question}</span>
                <span className="faq-toggle">{openFaq === idx ? '−' : '+'}</span>
              </div>
              {openFaq === idx && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-content">
          <h2 className="section-title">
            Ready to <span className="text-gradient">Transform</span> Your Digital Presence?
          </h2>
          <p className="section-description">
            Take the first step towards digital success. I'm eager to craft tailored solutions 
            that drive growth for your business. Let's embark on this transformative journey together.
          </p>
          <p className="contact-tagline">Unlock Your Digital Potential Today</p>
          
          <div className="contact-buttons">
            <a href="mailto:ambatimaneesha2006@gmail.com" className="btn-primary">Get Started</a>
            <button onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })} className="btn-secondary">
              Send Message
            </button>
          </div>
        </div>

        <div id="contact-form" className="contact-form-container">
          <h3>Send me a message</h3>
          <form ref={formRef} onSubmit={sendEmail} className="contact-form">
            <div className="form-group">
              <label>Name {errors.name && <span className="error">({errors.name})</span>}</label>
              <input type="text" name="user_name" id="name" placeholder="Enter your name" />
            </div>
            <div className="form-group">
              <label>Email {errors.email && <span className="error">({errors.email})</span>}</label>
              <input type="text" name="user_email" id="email" placeholder="Enter your email" />
            </div>
            <div className="form-group">
              <label>Message {errors.message && <span className="error">({errors.message})</span>}</label>
              <textarea name="message" id="message" rows="4" placeholder="Write your message"></textarea>
            </div>
            <div className="form-actions">
              <button 
                type="button" 
                onClick={() => { formRef.current.reset(); setErrors({}); }} 
                className="btn-secondary"
                disabled={isSending}
              >
                Clear
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={isSending}
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <a href={iconLinkList.github} target="_blank" rel="noreferrer" className="social-link">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" />
          </a>
          <a href={iconLinkList.linkedin} target="_blank" rel="noreferrer" className="social-link">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" />
          </a>
          <a href="mailto:ambatimaneesha2006@gmail.com" className="social-link">
            <img src="https://img.icons8.com/color/48/gmail--v1.png" alt="Email" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <div className="footer-logo">
              <span className="logo-3d">M</span>aneesha
            </div>
            <p className="footer-tagline">Building exceptional digital experiences</p>
            <div className="footer-social">
              {['github', 'linkedin'].map(social => (
                <a key={social} href={iconLinkList[social]} target="_blank" rel="noreferrer" className="footer-social-link">
                  <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${social}/${social}-original.svg`} alt={social} />
                </a>
              ))}
              <a href="mailto:ambatimaneesha2006@gmail.com" className="footer-social-link">
                <img src="https://img.icons8.com/color/48/gmail--v1.png" alt="email" />
              </a>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#publications">Publications</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>More</h4>
            <ul className="footer-links">
              <li><a href="#experience">Experience</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href={configJson.cv} target="_blank" rel="noreferrer">Download CV</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h4>Get In Touch</h4>
            <ul className="footer-contact">
              <li>📧 ambatimaneesha2006@gmail.com</li>
              <li>📍 Pune, India</li>
              <li>💼 Open to opportunities</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2025 Ambati Maneesha. All rights reserved. Made with ❤️ and React</p>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}

export default App;
