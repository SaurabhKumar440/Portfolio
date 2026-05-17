import profileImage from './profilepic.jpeg';

function Index() {
  const sections = [
    {
      id: 'about',
      title: 'About Me',
      content: 'I am a passionate Computer Science student specializing in AI & ML, with strong skills in web development and programming. I enjoy building scalable applications and solving real-world problems.',
    },
    {
      id: 'education',
      title: 'Education',
      cards: [
        {
          heading: 'B.Tech (CSE AIML)',
          description: 'ABES Engineering College, Ghaziabad (2024 – 2027)',
          detail: 'Percentage: 74.68%',
        },
        {
          heading: 'Diploma (CSE)',
          description: 'School of Management Sciences, Lucknow (2024)',
          detail: 'Percentage: 72.68%',
        },
        {
          heading: '10th Grade',
          description: "St.Joseph's School Chahania, Chandauli (2017)",
          detail: 'Percentage: 76%',
        },
      ],
    },
    {
      id: 'skills',
      title: 'Skills',
      skills: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'PHP', 'MySQL', 'Java', 'C++'],
    },
    {
      id: 'projects',
      title: 'Projects',
      cards: [
        {
          heading: 'Mandiwala.com',
          description: 'E-commerce platform connecting farmers and buyers using HTML, CSS, JS, PHP, MySQL.',
        },
        {
          heading: 'Online Examination System',
          description: 'Web-based exam platform built using Java, HTML, CSS, JS, and MySQL.',
        },
      ],
    },
    {
      id: 'certifications',
      title: 'Certifications',
      cards: [
        { heading: 'Advance Java - Softpro India' },
        { heading: 'AWS Machine Learning Foundation' },
        { heading: 'AWS Cloud Foundation' },
      ],
    },
    {
      id: 'contact',
      title: 'Contact Me',
      content: 'Feel free to connect with me on social media or send a message directly via email or phone.',
      contact: {
        phone: '7054568448',
        email: 'saurabh.24b15330015@abes.ac.in',
      },
      socials: [
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/saurabh-k-b61322333/' },
        { name: 'GitHub', url: 'https://github.com/SaurabhKumar440' },
        { name: 'Instagram', url: 'https://www.instagram.com/kumarajith_s/' },
      ],
    },
  ];

  return (
    <div className="app-shell">
      <header>
        <div className="hero">
          <div className="hero__image-wrap">
            <img className="hero__image" src={profileImage} alt="Profile" />
          </div>
          <div>
            <h1>Saurabh Kumar</h1>
            <p>Web Developer | AIML Student</p>
            <p>📞 7054568448 | ✉ saurabh.24b15330015@abes.ac.in</p>
          </div>
        </div>
      </header>

      <nav>
        {sections.map(section => (
          <a key={section.id} href={`#${section.id}`}>
            {section.title}
          </a>
        ))}
      </nav>

      <main>
        {sections.map(section => (
          <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>

            {section.content && <p>{section.content}</p>}

            {section.cards && (
              <div className="card-list">
                {section.cards.map((card, index) => (
                  <div key={index} className="card">
                    <h3>{card.heading}</h3>
                    {card.description && <p>{card.description}</p>}
                    {card.detail && <p>{card.detail}</p>}
                  </div>
                ))}
              </div>
            )}

            {section.contact && (
              <div className="contact-card">
                <p>
                  <strong>Phone:</strong>{' '}
                  <a href={`tel:${section.contact.phone}`}>{section.contact.phone}</a>
                </p>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${section.contact.email}`}>{section.contact.email}</a>
                </p>
              </div>
            )}

            {section.socials && (
              <div className="social-links">
                {section.socials.map(service => (
                  <a key={service.name} href={service.url} target="_blank" rel="noreferrer">
                    {service.name}
                  </a>
                ))}
              </div>
            )}

            {section.skills && (
              <div className="skills">
                {section.skills.map(skill => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            )}
          </section>
        ))}
      </main>

      <footer>
        <p>© 2026 Saurabh Kumar | Portfolio Website</p>
      </footer>
    </div>
  );
}

export default Index;
