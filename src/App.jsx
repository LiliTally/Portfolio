
import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  FileText,
  Globe2,
  Github,
  Mail,
  MapPin,
  Menu,
  Smartphone,
  Terminal,
  X
} from 'lucide-react';

// COMPÉTENCES
const skills = [
  {
    title: 'Développement',
    items: ['PHP', 'JavaScript', 'Python', 'Java']
  },
  {
    title: 'Frameworks & web',
    items: ['React', 'Node.js', 'JSP', 'Bootstrap']
  },
  {
    title: 'Données & conception',
    items: ['PostgreSQL', 'MySQL', 'SQL', 'UML', 'Merise']
  },
  {
    title: 'Environnement',
    items: ['VS Code', 'Eclipse', 'Git', 'XAMPP', 'WampServer', 'Linux']
  }
];

const skillIcons = [Code2, Globe2, Database, Terminal];

// PROJETS
const projects = [
  {
    number: '01',
    type: 'PROJET UNIVERSITAIRE · L2',
    title: 'Smart Santé 2035',
    subtitle: 'Système intelligent de gestion hospitalière',
    description:
      'Conception d’une application web destinée à faciliter l’orientation et la gestion des parcours au sein d’un établissement de santé. Le projet explore plusieurs espaces selon les rôles : patient, médecin, infirmier et agent.',
    tags: ['Application web', 'Gestion hospitalière', 'MySQL', 'IHM'],
    note: 'Projet académique — réalisation individuelle'
  },
  {
    number: '02',
    type: 'PROJET UNIVERSITAIRE · L1',
    title: 'Portail de recommandation',
    subtitle: 'Recommandation d’enseignants',
    description:
      'Réalisation en groupe d’un portail permettant de consulter et de recommander des enseignants. Le travail a notamment porté sur la modélisation des données et une première mise en pratique du développement web.',
    tags: ['Merise', 'SQL', 'PHP', 'Travail en équipe'],
    note: 'Projet de groupe avec soutenance'
  }
];

// NAVIGATION
const navItems = [
  ['À propos', '#about'],
  ['Compétences', '#skills'],
  ['Projets', '#projects'],
  ['Formation', '#education'],
  ['Contact', '#contact']
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">

      {/* NAVIGATION */}
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          RT<span>.</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Ouvrir le menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a
            className="nav-contact"
            href="#contact"
            onClick={closeMenu}
          >
            Me contacter <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>

        {/* ACCUEIL */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              PORTFOLIO · 2026
            </div>

            <h1>
              ANDRIAMBOLATIANA
              <br />
              <em>Rova Tally.</em>
            </h1>

            <p className="hero-lead">
              Étudiante en informatique
              <span> · </span>
              Développement logiciel & web
            </p>

            <p className="hero-intro">
              Je construis mes compétences en développement et en conception
              de solutions numériques. J’aime apprendre, comprendre les
              besoins et transformer des idées en applications utiles.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Voir mes projets <ArrowDown size={16} />
              </a>

              <a className="text-link" href="#contact">
                Parlons de votre projet <ArrowUpRight size={16} />
              </a>
              <a
  href="/CV_Rova_Tally.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="btn btn-secondary"
>
  Consulter mon CV 
</a>
            </div>
          </div>

          <div className="hero-side">
            <div className="portrait">
              <img
                src="/ma-photo.jpeg"
                alt="Photo de Rova Tally"
              />
            </div>

            <div className="hero-caption">
              <span className="caption-label">BASÉE À</span>
              <strong>Antananarivo, Madagascar</strong>

              <span className="caption-label caption-spaced">
                EN RECHERCHE
              </span>
              <strong>Stage de fin d’année · 6 mois</strong>
            </div>
          </div>

          <div className="hero-index">01 — 05</div>
        </section>

        {/* BANDEAU */}
        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CE QUI ME MOTIVE</span>
            <p>Développer. Concevoir. Résoudre.</p>
            <span className="strip-mark">✳</span>
          </div>
        </section>

        {/* À PROPOS */}
        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <span className="section-kicker">01 / À PROPOS</span>

            <h2>
              Curieuse de nature,
              <br />
              <em>orientée solutions.</em>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">
                Je suis étudiante en troisième année de Licence en
                Informatique à <strong>ESMIA INNOVATION</strong>, à Antananarivo.
              </p>

              <p>
                Mon parcours m’a permis d’explorer le développement web,
                la programmation orientée objet, les bases de données et la
                conception des systèmes d’information. À travers mes projets
                universitaires, j’apprends à structurer une application,
                travailler avec des données et réfléchir à l’expérience de
                ses utilisateurs.
              </p>

              <p>
                Je souhaite aujourd’hui renforcer mes compétences au sein
                d’une équipe, participer à des projets concrets et progresser
                dans le génie logiciel et le développement web.
              </p>
            </div>

            <aside className="about-facts">
              <div>
                <span>FORMATION</span>
                <strong>Licence 3 Informatique</strong>
              </div>

              <div>
                <span>ÉTABLISSEMENT</span>
                <strong>ESMIA INNOVATION</strong>
              </div>

              <div>
                <span>DOMAINES D’INTÉRÊT</span>
                <strong>Web · Logiciel · Bases de données</strong>
              </div>

              <div>
                <span>LOCALISATION</span>
                <strong>
                  <MapPin size={14} /> Antananarivo, Madagascar
                </strong>
              </div>
            </aside>
          </div>
        </section>

        {/* COMPÉTENCES */}
        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading heading-row">
              <div>
                <span className="section-kicker">02 / COMPÉTENCES</span>
                <h2>
                  Une boîte à outils
                  <br />
                  <em>en construction.</em>
                </h2>
              </div>

              <p className="heading-note">
                Des bases acquises en cours et mises en pratique dans des
                exercices et projets académiques. Je continue à apprendre
                et à consolider ces technologies.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((group, i) => {
                const Icon = skillIcons[i];

                return (
                  <article className="skill-card" key={group.title}>
                    <div className="skill-card-top">
                      <span>0{i + 1}</span>
                      <Icon size={22} />
                    </div>

                    <h3>{group.title}</h3>

                    <div className="tag-list">
                      {group.items.map(item => (
                        <span className="tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="skills-footnote">
              <span className="footnote-star">✳</span>
              Je privilégie la compréhension des outils et la qualité des
              bases plutôt que l’accumulation de technologies.
            </div>
          </div>
        </section>

        {/* PROJETS */}
        <section className="content-section section-wrap" id="projects">
          <div className="section-heading heading-row">
            <div>
              <span className="section-kicker">
                03 / PROJETS SÉLECTIONNÉS
              </span>

              <h2>
                Apprendre en
                <br />
                <em>faisant.</em>
              </h2>
            </div>

            <p className="heading-note">
              Quelques travaux universitaires qui illustrent mon parcours
              et les notions que j’ai commencé à mettre en pratique.
            </p>
          </div>

          <div className="project-list">
            {projects.map(project => (
              <article className="project-row" key={project.number}>
                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-content">
                  <span className="project-type">
                    {project.type}
                  </span>

                  <h3>{project.title}</h3>
                  <h4>{project.subtitle}</h4>
                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.tags.map(tag => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="project-note">
                    {project.note}
                  </span>
                </div>

                <div className="project-art" aria-hidden="true">
                  {project.number === '01' ? (
                    <img
                      src="/smart-sante.png"
                      alt="Smart Santé 2035"
                    />
                  ) : (
                    <>
                      <div className="diagram">
                        <div className="diagram-node">
                          ENSEIGNANT
                        </div>

                        <div className="diagram-line" />

                        <div className="diagram-nodes">
                          <i />
                          <i />
                          <i />
                        </div>
                      </div>

                      <span>PORTAIL / SQL</span>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>

          
        </section>

        {/* FORMATION */}
        <section className="education-section" id="education">
          <div className="section-wrap education-grid">
            <div className="section-heading">
              <span className="section-kicker">04 / FORMATION</span>

              <h2>
                Construire des
                <br />
                <em>fondations solides.</em>
              </h2>
            </div>

            <div className="timeline">
              <article className="timeline-item current">
                <span className="timeline-date">
                  2025 — AUJOURD’HUI
                </span>

                <div>
                  <h3>Licence 3 — Informatique</h3>
                  <p className="timeline-place">
                    ESMIA INNOVATION · Antananarivo
                  </p>
                  <p>
                    Développement logiciel, développement mobile,
                    systèmes d’information et bases de données.
                  </p>
                </div>

                <span className="timeline-marker" />
              </article>

              <article className="timeline-item">
                <span className="timeline-date">2025 — 2026</span>

                <div>
                  <h3>Licence 2 — Informatique</h3>
                  <p className="timeline-place">
                    ESMIA INNOVATION
                  </p>
                  <p>
                    Programmation orientée objet, développement web,
                    bases de données, réseaux informatiques et conception
                    des systèmes d’information.
                  </p>
                </div>

                <span className="timeline-marker" />
              </article>

              <article className="timeline-item">
                <span className="timeline-date">2023</span>

                <div>
                  <h3>Baccalauréat</h3>
                  <p className="timeline-place">Madagascar</p>
                  <p>Diplôme obtenu avec mention.</p>
                </div>

                <span className="timeline-marker" />
              </article>
            </div>
          </div>
        </section>

        {/* MÉTHODE DE TRAVAIL */}
        <section className="content-section section-wrap approach-section">
          <div className="section-heading">
            <span className="section-kicker">
              05 / MA FAÇON DE TRAVAILLER
            </span>

            <h2>
              Le progrès, <em>pas à pas.</em>
            </h2>
          </div>

          <div className="approach-grid">
            <div>
              <span>01</span>
              <h3>Comprendre</h3>
              <p>
                Clarifier le besoin et réfléchir à la personne qui
                utilisera la solution.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Structurer</h3>
              <p>
                Organiser les données, les fonctionnalités et les
                différentes étapes.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Réaliser</h3>
              <p>
                Développer, tester, corriger et apprendre de chaque
                itération.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-kicker">06 / CONTACT</span>

            <h2>
              Un projet, une opportunité
              <br />
              de stage ? <em>Échangeons.</em>
            </h2>

            <p>
              Je suis à la recherche d’un stage de fin d’année de six mois
              dans le domaine du génie logiciel ou du développement
              informatique.
            </p>

            <div className="contact-details">
              <a href="tel:+261346020570">
                <span>
                  <Smartphone size={17} /> Téléphone
                </span>
                <strong>
                  +261 34 60 205 70 <ArrowUpRight size={15} />
                </strong>
              </a>
              <a href="mailto:rovatally@gmail.com">
  <span>
    <Mail size={17} /> E-mail
  </span>
  <strong>
    rovatally@gmail.com <ArrowUpRight size={15} />
  </strong>
</a>
<a
  href="https://github.com/LiliTally"
  target="_blank"
  rel="noopener noreferrer"
>
  <span>
    <Github size={17} /> GitHub
  </span>
  <strong>
    Voir mon profil <ArrowUpRight size={15} />
  </strong>
</a>

              <div>
                <span>
                  <MapPin size={17} /> Localisation
                </span>
                <strong>Antananarivo, Madagascar</strong>
              </div>

              <div>
                
                <a
  href="/CV-Rova-Tally.pdf"
  download="CV_Rova_Tally.pdf"
  className="btn btn-primary"
>
  Télécharger mon CV
</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* PIED DE PAGE */}
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <a className="wordmark" href="#home">
            RT<span>.</span>
          </a>

          <span>© 2026 · ANDRIAMBOLATIANA Rova Tally</span>

          <a href="#home">Retour en haut ↑</a>
        </div>
      </footer>

    </div>
  );
}

export default App;
