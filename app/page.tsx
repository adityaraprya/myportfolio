const projects = [
  {
    number: "01",
    name: "Maritime AI",
    type: "Geospatial ML · Anomaly Detection",
    description:
      "A spatiotemporal analytics workflow for maritime AIS data, combining geospatial preprocessing, vessel classification, anomaly detection and network analysis.",
    stack: ["Python", "GeoPandas", "Scikit-learn", "Statsmodels", "NetworkX"],
    href: "https://github.com/adityaraprya/maritime-ai",
    label: "Explore repository",
  },
  {
    number: "02",
    name: "ORBIT",
    type: "Process Mining · Data Analytics",
    description:
      "An event-log analytics project using the BPI Challenge 2013 incident data, with validation practices that distinguish event-level and case-level measures.",
    stack: ["Python", "Process Mining", "Streamlit", "Data Validation"],
    href: "https://github.com/adityaraprya/ORBIT",
    demo: "https://adityaorbit.streamlit.app/",
    label: "Explore repository",
  },
  {
    number: "03",
    name: "Nexus Transformation Platform",
    type: "Operational Analytics · Transformation",
    description:
      "A portfolio project exploring operational improvement through structured requirements, process analysis and data-informed transformation planning.",
    stack: ["Python", "Analytics", "Process Improvement", "Documentation"],
    href: "https://github.com/adityaraprya/Nexus-Transformation-Platform",
    label: "Explore repository",
  },
];

const capabilities = [
  { group: "Programming", items: "Python · SQL · Git" },
  { group: "Data & Analytics", items: "Pandas · NumPy · PostgreSQL · Power BI" },
  { group: "Machine Learning", items: "Scikit-learn · Random Forest · Isolation Forest · Statistical Modelling" },
  { group: "Geospatial", items: "GeoPandas · QGIS · NetworkX" },
  { group: "Engineering workflow", items: "GitHub Actions · Streamlit · Data Validation" },
  { group: "Currently developing", items: "PyTorch · MLflow · Docker · AWS fundamentals" },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#home">A<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#skills">Capabilities</a>
          <a href="#journey">Journey</a>
        </div>
        <a className="nav-cta" href="mailto:aditya.raprya@gmail.com">Let&apos;s talk <Arrow /></a>
      </nav>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO EARLY-CAREER OPPORTUNITIES</div>
          <p className="hero-kicker">DATA · MACHINE LEARNING · ENGINEERING</p>
          <h1>Turning complex data<br />into <em>useful systems.</em></h1>
          <p className="hero-intro">
            I&apos;m Aditya, a Data Science postgraduate building practical skills across
            Python, machine learning, data quality and analytical engineering.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <Arrow /></a>
            <a className="text-link" href="https://github.com/adityaraprya" target="_blank" rel="noreferrer">GitHub profile <Arrow /></a>
          </div>
          <div className="hero-meta">
            <span>Based in India</span><span className="meta-divider" />
            <span>Open to Japan opportunities</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract data visualization">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-orbit orbit-three" />
          <div className="art-core"><span>DATA</span><strong>↗</strong></div>
          <span className="art-label label-top">SIGNAL / 001</span>
          <span className="art-label label-bottom">INSIGHT IN MOTION</span>
          <span className="art-node node-one" />
          <span className="art-node node-two" />
          <span className="art-node node-three" />
        </div>
        <div className="hero-index"><span>01</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro-band">
        <div className="shell intro-grid">
          <p className="section-label">THE THROUGHLINE</p>
          <p className="intro-statement">
            I&apos;m interested in the engineering behind trustworthy data —
            from <span>clean inputs</span> and thoughtful analysis to models
            that can be evaluated, understood and improved.
          </p>
        </div>
      </section>

      <section className="section shell" id="about">
        <div className="section-heading">
          <div><p className="section-label">01 / ABOUT</p><h2>Curious by nature.<br /><em>Practical by design.</em></h2></div>
          <p className="section-aside">A multidisciplinary foundation shaped by engineering, business exposure and postgraduate study in data science.</p>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              My background combines a B.Tech in Mechanical Engineering with
              postgraduate study in Data Science. That mix has shaped how I
              approach technical problems: understand the system, question the
              data, test assumptions and communicate the result clearly.
            </p>
            <p>
              Through independent projects, I&apos;ve worked with geospatial
              vessel data, event logs, statistical methods and classical
              machine-learning models. I&apos;m now deepening my foundations in
              ML engineering, reproducibility and reliable data workflows.
            </p>
            <a className="text-link" href="https://www.linkedin.com/in/aditya-bb5a85182/" target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow /></a>
          </div>
          <div className="fact-card">
            <div className="fact"><span>01</span><div><strong>M.Sc. Data Science</strong><small>Dr. Bhim Rao Ambedkar University · Expected 2027</small></div></div>
            <div className="fact"><span>02</span><div><strong>B.Tech Mechanical Engineering</strong><small>Eshan Group of Institutions · 2024</small></div></div>
            <div className="fact"><span>03</span><div><strong>Engineering internship</strong><small>DRDO · UAV-related engineering exposure · 2023</small></div></div>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell section">
          <div className="section-heading">
            <div><p className="section-label">02 / SELECTED WORK</p><h2>Projects with a<br /><em>point of view.</em></h2></div>
            <p className="section-aside">A selection of work exploring data quality, machine learning, geospatial analysis and operational intelligence.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                </div>
                <div className="project-links">
                  <a href={project.href} target="_blank" rel="noreferrer">{project.label} <Arrow /></a>
                  {project.demo ? <a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">Live demo <Arrow /></a> : null}
                </div>
              </article>
            ))}
          </div>
          <p className="project-note">Projects are independently developed portfolio work. Technical details and outcomes are documented in their respective repositories.</p>
        </div>
      </section>

      <section className="section shell" id="skills">
        <div className="section-heading">
          <div><p className="section-label">03 / CAPABILITIES</p><h2>Tools are useful.<br /><em>Thinking matters more.</em></h2></div>
          <p className="section-aside">A practical toolkit for exploring data, building analytical workflows and communicating findings. Skills are listed by current experience and learning focus.</p>
        </div>
        <div className="skills-grid">
          {capabilities.map((item, index) => (
            <div className="skill-row" key={item.group}>
              <span className="skill-index">0{index + 1}</span>
              <div><h3>{item.group}</h3><p>{item.items}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="journey-section" id="journey">
        <div className="shell section">
          <div className="section-heading">
            <div><p className="section-label">04 / EXPERIENCE & EDUCATION</p><h2>Building from<br /><em>strong foundations.</em></h2></div>
            <p className="section-aside">An evolving path across engineering, business and data science.</p>
          </div>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-date">2025 — 2027</span><div><h3>M.Sc. Data Science</h3><p>Dr. Bhim Rao Ambedkar University, Agra · In progress</p></div><span className="timeline-kind">EDUCATION</span></div>
            <div className="timeline-item"><span className="timeline-date">2024 — PRESENT</span><div><h3>Business Development Manager</h3><p>Raprya & Co., Agra</p></div><span className="timeline-kind">EXPERIENCE</span></div>
            <div className="timeline-item"><span className="timeline-date">2024</span><div><h3>Business Development Executive</h3><p>Aptitech Education, Noida</p></div><span className="timeline-kind">EXPERIENCE</span></div>
            <div className="timeline-item"><span className="timeline-date">2023</span><div><h3>Mechanical Engineering Intern</h3><p>DRDO, Agra · UAV aerodynamics and engineering design exposure</p></div><span className="timeline-kind">INTERNSHIP</span></div>
            <div className="timeline-item"><span className="timeline-date">2020 — 2024</span><div><h3>B.Tech Mechanical Engineering</h3><p>Eshan Group of Institutions</p></div><span className="timeline-kind">EDUCATION</span></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <p className="section-label">05 / GET IN TOUCH</p>
          <h2>Good work starts<br />with a <em>conversation.</em></h2>
          <p className="contact-copy">Interested in data, machine learning or engineering opportunities? I&apos;d be glad to connect.</p>
          <a className="button button-light" href="mailto:aditya.raprya@gmail.com">Email me <Arrow /></a>
          <div className="contact-bottom">
            <a href="https://github.com/adityaraprya" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            <a href="https://www.linkedin.com/in/aditya-bb5a85182/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a href="mailto:aditya.raprya@gmail.com">Email <Arrow /></a>
            <span>© 2026 Aditya</span>
          </div>
        </div>
      </section>
    </main>
  );
}