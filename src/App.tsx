import { useEffect, useState } from 'react';
import { HeroImage } from './components/HeroImage/Index';
import { Card } from './components/Card/Index';
import { projects } from './portfolio/projects';
import {
  GlobalStyle,
  PortfolioText as Text,
  PortfolioLabel as Label,
  PortfolioButton as Button,
  Header,
  HeaderContent,
  Navigation,
  Main,
  Grid,
  ProjectGrid,
  Panel,
  Tags,
  Footer,
  SkipLink,
} from './portfolio/Portfolio.styles';

const pages = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'resources', label: 'Resources' },
  { id: 'setup', label: 'Developer Setup' },
];

function currentPage() {
  const page = window.location.hash.slice(1);
  return pages.some((item) => item.id === page) ? page : 'home';
}

function App() {
  const [page, setPage] = useState(currentPage);

  useEffect(() => {
    const handleNavigation = () => setPage(currentPage());
    window.addEventListener('hashchange', handleNavigation);
    return () => window.removeEventListener('hashchange', handleNavigation);
  }, []);

  useEffect(() => {
    const name = pages.find((item) => item.id === page)?.label;
    document.title = `${name} | Cyrus Gatus`;
  }, [page]);

  function navigate(id: string) {
    setPage(id);
    window.location.hash = id;
    window.scrollTo(0, 0);
  }

  return (
    <>
      <GlobalStyle />
      <SkipLink href="#main-content">Skip to content</SkipLink>
      <Header>
        <HeaderContent>
          <a className="name" href="#home" onClick={() => navigate('home')}>
            <img src="/images/cg-logo.png" alt="" width="56" height="56" />
            <span>Cyrus Gatus</span>
          </a>
          <Navigation aria-label="Main navigation">
            {pages.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={page === item.id ? 'page' : undefined}
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </a>
            ))}
          </Navigation>
        </HeaderContent>
      </Header>

      <Main id="main-content" tabIndex={-1}>
        {page === 'home' && (
          <>
            <Label text="Coursework & personal growth" />
            <h1>Hi, I’m Cyrus.</h1>
            <p className="intro">
              I’m Cyrus Jade Gatus, a Full Stack Web Development student at Red
              River College Polytechnic in Winnipeg. I build responsive websites
              and database-backed applications, with an interest in making
              useful tools that are straightforward to use.
            </p>
            <p className="intro">
              My experience in technical support has taught me to troubleshoot
              carefully and explain solutions clearly. As Lead Web Developer for
              the Bits and Bytes Association and a co-founder of 4Loop, I also
              enjoy turning ideas into working websites with other students and
              stakeholders.
            </p>
            <Button
              label="Explore my work"
              backgroundColor="#185b46"
              onClick={() => navigate('work')}
            />
            <section aria-label="Portfolio introduction">
              <HeroImage
                src="/images/portfolio-background.svg"
                alt=""
                title="Thoughtful interfaces. Practical solutions."
                description="Web development, real-world problem solving, and a growing collection of projects."
                backgroundColor="#0c2048"
              />
            </section>
            <Panel>
              <Label text="My process" />
              <h2>How I approach a project</h2>
              <Text text="I start by understanding who the project is for and what they need to accomplish. Whether I’m presenting a bakery’s menu or helping someone find nearby street closures, I want the interface to make the next step clear." />
              <p>
                Before adding features, I break the requirements into smaller
                tasks and build a working foundation. I think about the data,
                page structure, and components that can be reused. This helps me
                keep the code organised and makes later changes easier to
                understand.
              </p>
              <Grid>
                <div>
                  <h3>Build with a purpose</h3>
                  <p>
                    I connect design decisions to the task at hand: clear
                    navigation for a business website, useful filters for a
                    catalogue, or a map that makes location data easier to
                    explore. I check the layout on smaller screens as well as on
                    my desktop.
                  </p>
                </div>
                <div>
                  <h3>Check, improve, and explain</h3>
                  <p>
                    My technical support experience shapes how I troubleshoot:
                    reproduce the issue, gather evidence, make a focused change,
                    and verify the result. I combine automated checks with
                    browser testing, then document how someone else can run and
                    understand the project.
                  </p>
                </div>
              </Grid>
              <p>
                Working with stakeholders through Bits and Bytes and with other
                students through 4Loop has also taught me to ask questions early
                and explain decisions clearly. A project is more useful when the
                people involved understand both the result and how to maintain
                it.
              </p>
            </Panel>
          </>
        )}

        {page === 'work' && (
          <>
            <Label text="Selected coursework" />
            <h1>Work</h1>
            <p className="intro">
              Projects that helped me practise application development,
              component design, testing, and deployment.
            </p>
            <ProjectGrid>
              {projects.map((project) => (
                <Card
                  key={project.title}
                  src={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                  description={project.description}
                >
                  <Tags aria-label={`${project.title} technologies`}>
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </Tags>
                  <a href={project.link}>View project on GitHub</a>
                </Card>
              ))}
            </ProjectGrid>
          </>
        )}

        {page === 'skills' && (
          <>
            <Label text="Technical skills & practical experience" />
            <h1>Skills</h1>
            <p className="intro">
              My background combines software development with hands-on
              technical support. Through coursework, independent projects, and
              customer-facing roles, I’ve learned to approach problems
              carefully, build practical solutions, and explain my work clearly.
            </p>
            <Grid>
              <Panel>
                <h2>Frontend development</h2>
                <Text text="I build responsive interfaces with HTML, CSS, JavaScript, React, and TypeScript. My projects range from promotional websites for small businesses to interactive maps and reusable component libraries. I focus on readable layouts, useful navigation, and interfaces that adapt to different screen sizes." />
                <p>
                  The Good Baker and CyBuild helped me practise presenting
                  information clearly. UI Garden introduced a more structured
                  approach: reusable components with defined props, documented
                  states, and consistent styling.
                </p>
                <Tags>
                  {[
                    'HTML',
                    'CSS',
                    'JavaScript',
                    'TypeScript',
                    'React',
                    'styled-components',
                    'Responsive design',
                  ].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </Tags>
              </Panel>

              <Panel>
                <h2>Backend development & data</h2>
                <Text text="I use server-side code and relational databases to support features beyond the interface. My experience includes CRUD operations, authentication, role-based access, database relationships, and importing structured data." />
                <p>
                  The Sifted Brewery gave me experience with PHP, MySQL, PDO,
                  and prepared statements. In the Kanto Pokédex, I used Rails
                  models and Active Record associations to connect Pokémon,
                  elemental types, and imported CSV data.
                </p>
                <Tags>
                  {[
                    'PHP',
                    'MySQL',
                    'SQL',
                    'PDO',
                    'Ruby on Rails',
                    'Active Record',
                    'CSV imports',
                  ].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </Tags>
              </Panel>

              <Panel>
                <h2>APIs & interactive applications</h2>
                <Text text="I work with external data to build interfaces that respond to user input. This includes requesting data, filtering results, handling searches, and presenting information in a useful visual format." />
                <p>
                  The Winnipeg Street Closure Locator combines municipal open
                  data with Leaflet maps, address searches, and browser
                  location. It helped me connect JavaScript logic with a
                  practical question: which closures are near the user?
                </p>
                <Tags>
                  {[
                    'REST APIs',
                    'JavaScript',
                    'Leaflet',
                    'Geolocation',
                    'Data filtering',
                  ].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </Tags>
              </Panel>

              <Panel>
                <h2>Testing & development workflow</h2>
                <Text text="I’m developing habits that make code easier to maintain and share. I use Git for version control, Storybook to inspect component states, and automated checks to catch problems before changes move further through the workflow." />
                <p>
                  My component library includes tests for visibility, disabled
                  styling, and user interactions. Husky runs local checks before
                  commits, while GitHub Actions repeats formatting, linting,
                  TypeScript, and test checks remotely. Docker packages the
                  production app with its server.
                </p>
                <Tags>
                  {[
                    'Git',
                    'GitHub',
                    'Jest',
                    'React Testing Library',
                    'Storybook',
                    'Husky',
                    'GitHub Actions',
                    'Docker',
                  ].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </Tags>
              </Panel>

              <Panel>
                <h2>Troubleshooting & technical support</h2>
                <Text text="My technical support experience has taught me to diagnose an issue before choosing a fix. I’ve worked with computers, printers, software, POS systems, and network connectivity, while documenting findings and communicating with users and support teams." />
                <p>
                  At Best Western Premier Winnipeg East and Staples, I developed
                  practical problem-solving and customer service skills. I bring
                  that same approach to debugging applications: reproduce the
                  problem, gather evidence, make a focused change, and verify
                  the result.
                </p>
              </Panel>

              <Panel>
                <h2>Collaboration & leadership</h2>
                <Text text="As Lead Web Developer for the Bits and Bytes Association, I work with stakeholders to understand website needs and turn them into development tasks. I also co-founded 4Loop to gain practical experience through collaborative student projects." />
                <p>
                  Leading a volunteer technical support team has strengthened my
                  ability to coordinate responsibilities, prepare equipment, and
                  communicate under time pressure. These experiences influence
                  how I organise development work and support others.
                </p>
              </Panel>
            </Grid>
          </>
        )}

        {page === 'resources' && (
          <>
            <Label text="Documentation & learning references" />
            <h1>Resources</h1>
            <p className="intro">
              These references connect directly to the technologies used in my
              coursework. They provide explanations and examples for building
              interfaces, working with data, testing behaviour, and delivering
              applications.
            </p>
            <Grid>
              {[
                {
                  title: 'React',
                  summary:
                    'The official React guide explains components, props, state, and effects through practical examples.',
                  detail:
                    'It connects to the structure of this portfolio and UI Garden: small components receive data through props, while state controls interactions and page navigation.',
                  link: 'https://react.dev/learn',
                  icon: '⚛',
                },
                {
                  title: 'TypeScript',
                  summary:
                    'The TypeScript handbook explains how types describe data and help catch mistakes during development.',
                  detail:
                    'Component prop interfaces make the library easier to understand and reuse. Type checking also catches issues that formatting tools and unit tests may not identify.',
                  link: 'https://www.typescriptlang.org/docs/handbook/intro.html',
                  icon: '⌘',
                },
                {
                  title: 'Storybook',
                  summary:
                    'Storybook documentation covers isolated component examples, controls, and documentation.',
                  detail:
                    'UI Garden uses stories to display default and disabled states. This makes it easier to inspect a component without finding every use of it inside the full application.',
                  link: 'https://storybook.js.org/docs/8/',
                  icon: '▦',
                },
                {
                  title: 'React Testing Library',
                  summary:
                    'Testing Library encourages tests that interact with an interface in ways similar to its users.',
                  detail:
                    'Its queries help check visible content, accessible names, and form interactions. In this project, those checks complement CSS assertions and TypeScript validation.',
                  link: 'https://testing-library.com/docs/react-testing-library/intro/',
                  icon: '✓',
                },
                {
                  title: 'Ruby on Rails Guides',
                  summary:
                    'The Rails guides explain application structure, database migrations, models, associations, controllers, and views.',
                  detail:
                    'These concepts underpin the Kanto Pokédex. Active Record associations connect Pokémon to elemental types, while controllers and ERB views support searching and browsing.',
                  link: 'https://guides.rubyonrails.org/',
                  icon: '◇',
                },
                {
                  title: 'PHP PDO',
                  summary:
                    'The PHP manual documents PDO database connections, prepared statements, and query execution.',
                  detail:
                    'These techniques are part of The Sifted Brewery’s database layer. Prepared statements help separate query structure from supplied values when working with application data.',
                  link: 'https://www.php.net/manual/en/book.pdo.php',
                  icon: '▤',
                },
                {
                  title: 'Leaflet',
                  summary:
                    'Leaflet provides documentation and examples for interactive maps, markers, popups, and map events.',
                  detail:
                    'The Winnipeg Street Closure Locator uses Leaflet to turn location data into an interactive map that users can explore alongside their search results.',
                  link: 'https://leafletjs.com/reference.html',
                  icon: '⌖',
                },
                {
                  title: 'Docker & GitHub Actions',
                  summary:
                    'Docker documentation explains images and containers, while GitHub Actions documents automated repository workflows.',
                  detail:
                    'Together, these tools support the delivery process for this portfolio: GitHub checks the code remotely, and Docker builds and serves the production application.',
                  link: 'https://docs.docker.com/',
                  icon: '▣',
                },
              ].map((resource) => (
                <Panel key={resource.title}>
                  <span aria-hidden="true">{resource.icon}</span>
                  <h2>{resource.title}</h2>
                  <Text text={resource.summary} />
                  <p>{resource.detail}</p>
                  <a href={resource.link}>
                    Explore {resource.title} documentation
                  </a>
                  {resource.title === 'Docker & GitHub Actions' && (
                    <p>
                      <a href="https://docs.github.com/en/actions">
                        Read GitHub Actions documentation
                      </a>
                    </p>
                  )}
                </Panel>
              ))}
            </Grid>
          </>
        )}

        {page === 'setup' && (
          <>
            <Label text="Tools, environment & everyday workflow" />
            <h1>Developer Setup</h1>
            <p className="intro">
              My setup combines Windows applications with an Ubuntu development
              environment. I keep the workflow straightforward: edit the code,
              inspect the result, run the checks, and use version control to
              record the changes.
            </p>
            <Grid>
              <Panel>
                <h2>VS Code</h2>
                <Text text="I use Visual Studio Code connected to Ubuntu through WSL. This lets me edit the Linux project directly while keeping a familiar Windows editor interface." />
                <p>
                  The Explorer helps me move between component implementations,
                  TypeScript props, Storybook stories, and tests. Keeping
                  related files together makes it easier to understand how a
                  component behaves and where a change belongs.
                </p>
                <p>
                  I use the editor’s terminal for commands and the browser for
                  visual checks. Prettier provides consistent formatting, while
                  ESLint and TypeScript provide another layer of feedback.
                </p>
              </Panel>

              <Panel>
                <h2>Terminal</h2>
                <Text text="I open Ubuntu from PowerShell with wsl -d Ubuntu. Inside Ubuntu, I use the terminal to run npm scripts, inspect Git changes, execute tests, and build Docker images." />
                <p>
                  Project files live inside Ubuntu rather than on the mounted
                  Windows drive. This change made dependency installation and
                  development server startup more practical during the earlier
                  component library assignments.
                </p>
                <p>
                  I prefer named npm scripts for repeated tasks. Commands such
                  as npm run check and npm run build make the intended action
                  clear and keep local and automated workflows consistent.
                </p>
              </Panel>

              <Panel>
                <h2>Editor font</h2>
                <Text text="My preferred editor font is Times New Roman. Its serif letterforms give the workspace a familiar appearance, and I’ve also chosen it for this portfolio’s typography." />
                <p>
                  The website includes Times and a generic serif fallback. This
                  keeps the content readable on devices where Times New Roman is
                  not installed, without requiring a font download.
                </p>
              </Panel>

              <Panel>
                <h2>Version control</h2>
                <Text text="I use Git to keep a history of changes and GitHub Desktop to review and publish work. Separate assignment branches let me build on earlier projects while keeping their submitted versions available." />
                <p>
                  Before committing, I review the changed files and use a
                  message that describes the completed change. Husky runs the
                  quality checks during a normal commit, and GitHub Actions
                  repeats them after the branch is pushed.
                </p>
              </Panel>

              <Panel>
                <h2>Testing & previewing</h2>
                <Text text="I check the interface in both the full application and Storybook. The application shows how components work together, while Storybook makes individual states and editable props easier to inspect." />
                <p>
                  Automated tests cover component visibility, disabled
                  backgrounds, and important interactions. I also resize the
                  browser and check navigation manually, since passing DOM tests
                  alone does not prove that a layout looks correct.
                </p>
              </Panel>

              <Panel>
                <h2>Production environment</h2>
                <Text text="Docker provides a separate production environment. The build stage installs dependencies from the lockfile, checks the code, and creates an optimized React build. Nginx serves the finished files." />
                <p>
                  This keeps the delivery instructions independent of my local
                  editor and development server. Someone reviewing the project
                  can build the submitted source with Docker instead of
                  reproducing my entire development setup.
                </p>
              </Panel>
            </Grid>
          </>
        )}
      </Main>
      <Footer>
        <p>Cyrus Gatus · Coursework portfolio</p>
        <a href="https://github.com/Zyo-yo">GitHub profile</a>
      </Footer>
    </>
  );
}

export default App;
