# Assignment 14: Coursework Portfolio

**Student:** Cyrus Jade Gatus

A multi-page portfolio built with Create React App, TypeScript, and the
reusable component library developed in Assignments 12 and 13.

## Submission branch

https://github.com/Zyo-yo/gatus_cyrus_ui_garden/tree/assignment14

Use the assignment14 branch for this submission.
Earlier assignment branches contain different Docker configurations.

## Instructor quick start

Requirements:

- Docker running with Linux-container support.
- Internet access to download base images and npm packages during the build.
- Host port 5575 available.

No local Node.js, Ruby, PHP, or database installation is required to run
the portfolio through Docker. Featured projects are described and linked;
their separate application servers are not required.

Clone the correct branch:

```bash
git clone --branch assignment14 --single-branch https://github.com/Zyo-yo/gatus_cyrus_ui_garden.git
cd gatus_cyrus_ui_garden
```

Alternatively, download the ZIP from the assignment14 branch and extract it.
Open a terminal in the folder containing Dockerfile and package.json.

Build the production image:

```bash
docker build -t gatus_cyrus_assignment14 .
```

Create and start the required container:

```bash
docker run -d -p 5575:80 --name gatus_cyrus_coding_assignment14 gatus_cyrus_assignment14
```

Open http://localhost:5575 or http://127.0.0.1:5575.

### Port clarification

The Assignment 14 instructions and Docker rubric specify port 5575.
The README rubric row mentions 8083, which conflicts with those requirements.
This project consistently uses 5575.

## Docker verification

```bash
docker ps --filter name=gatus_cyrus_coding_assignment14
docker exec gatus_cyrus_coding_assignment14 pwd
curl -I http://127.0.0.1:5575
```

Expected results:

- Container: gatus_cyrus_coding_assignment14
- Port mapping: 5575:80
- Working directory: /gatus_cyrus_final_site
- HTTP status: 200 OK

View production files and server logs:

```bash
docker exec gatus_cyrus_coding_assignment14 ls
docker logs gatus_cyrus_coding_assignment14
```

The build and these runtime settings were verified on the student's machine.
Compatibility on another device depends on a functioning Docker installation
and access to the required downloads.

## How the Docker build works

The Dockerfile uses two stages.

1. Node installs dependencies from package-lock.json with npm ci.
2. The build stage runs formatting, ESLint, TypeScript, and all tests.
3. Create React App creates the optimized production files.
4. Nginx serves those files from /gatus_cyrus_final_site.

HUSKY=0 skips Git hook installation inside Docker.
It does not skip the explicit npm run check command.

.dockerignore excludes local dependencies, existing builds, coverage,
and Git metadata. The image builds from the submitted source rather
than relying on files generated on the student's machine.

Images, the logo, and decorative artwork are stored in public/images
and included in the production build.

GitHub links and documentation links require an internet connection.
The portfolio itself does not need the featured applications running.

## Stop and restart

```bash
docker stop gatus_cyrus_coding_assignment14
docker start gatus_cyrus_coding_assignment14
```

Use docker start for an existing container.
Running docker run again with the same name produces a name conflict.

## Rebuild after source changes

Build the updated image:

```bash
docker build -t gatus_cyrus_assignment14 .
```

Replace only this assignment container:

```bash
docker stop gatus_cyrus_coding_assignment14
docker rm gatus_cyrus_coding_assignment14
docker run -d -p 5575:80 --name gatus_cyrus_coding_assignment14 gatus_cyrus_assignment14
```

For a build without cached build steps:

```bash
docker build --no-cache -t gatus_cyrus_assignment14 .
```

Refresh the browser after replacing the container.

## Portfolio pages

| Page            | Content                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------- |
| Home            | Introduction, background, and project approach                                                  |
| Work            | Five projects with descriptions, images, repository links, and technology lists                 |
| Skills          | Frontend, backend, APIs, testing, technical support, and collaboration                          |
| Resources       | Documentation references with explanations connected to the projects                            |
| Developer Setup | VS Code, Ubuntu terminal, font preference, version control, testing, and production environment |

The site uses hash-based navigation:

- /#home
- /#work
- /#skills
- /#resources
- /#setup

The navigation supports direct links and browser history without requiring
a separate backend route for each page.

## Featured projects

- The Good Baker: promotional website for a Filipino bakery.
- The Sifted Brewery: PHP and MySQL cafe content management system.
- Winnipeg Street Closure Locator: JavaScript and Leaflet mapping application.
- Kanto Pokédex: Rails application with CSV imports, associations, search,
  and encounter information.
- CyBuild: mock custom-PC business website.

Project content is maintained in src/portfolio/projects.ts.
The descriptions are based on the student's projects and supplied material.

## Component library integration

The portfolio reuses these library components:

| Component | Portfolio use                            |
| --------- | ---------------------------------------- |
| Button    | Homepage action                          |
| Label     | Page introduction labels                 |
| Text      | Descriptive content throughout the pages |
| HeroImage | Homepage hero                            |
| Card      | Featured project cards                   |

Portfolio-specific styled wrappers adjust Button, Label, and Text colours
without changing the library's original Storybook defaults.

The full 13-component library remains in src/components with its stories,
props, tests, and exports.

Each component folder contains:

```text
ComponentName.tsx
ComponentName.types.tsx
ComponentName.stories.tsx
ComponentName.tests.tsx
Index.ts
```

Portfolio layout styles are in src/portfolio/Portfolio.styles.tsx.
Navigation and page content are in src/App.tsx.

## Local development

Development uses Node.js 24, npm, and Git.

On Windows, open Ubuntu from PowerShell:

```powershell
wsl -d Ubuntu
```

For the existing development copy:

```bash
cd ~/projects/gatus_cyrus_ui_garden
```

For a fresh clone, follow the branch-specific clone instructions above.

Install dependencies:

```bash
npm ci
```

The prepare script installs Husky hooks when working in a Git clone.

Start the React development server:

```bash
BROWSER=none npm start
```

Open http://localhost:3000.
Press Ctrl+C to stop.

To open the project in VS Code:

```bash
code .
```

The preferred font is Times New Roman.
The website falls back to Times or the device's serif font when necessary.

## Storybook

Start Storybook:

```bash
npm run storybook -- --no-open
```

Open http://localhost:6006.

Under Library, inspect Button, Label, Text, HeroImage, and Card to demonstrate
the components used in the portfolio.

Use Controls to change props. Compare Default and Disabled stories.
The other library components remain available under Library as well.

Press Ctrl+C to stop.

Build static Storybook documentation:

```bash
npm run build-storybook
```

Output: storybook-static/

Storybook is separate from the Docker-served portfolio.
Its original component stories show the library defaults.

## Quality checks and tests

Run all checks:

```bash
npm run check
```

This runs, in order:

1. Prettier formatting check.
2. ESLint with zero warnings allowed.
3. TypeScript validation.
4. Jest and React Testing Library tests.

Individual commands:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test:ci
```

Apply formatting:

```bash
npm run format
```

Current verified result: 39 passing tests across 14 suites.

The component tests cover visibility, disabled backgrounds, and selected
interactions. Portfolio tests cover the introduction, navigation to Work,
project link count, and Developer Setup content.

The test command discovers both .test.tsx and .tests.tsx files.

Tests do not replace manual browser checks for layout, image loading,
readability, or all external links.

## Husky

Normal local commits run npm run check through .husky/pre-commit.

Verify installation:

```bash
git config --get core.hooksPath
```

Expected: .husky/\_

Review and commit changes:

```bash
git status --short
git diff
git add .
git commit -m "Describe the completed changes"
```

A failing check rejects the commit.
Hooks check the working tree, so stage the intended final changes.

The earlier Assignment 13 work verified formatting, lint, and test rejection
with deliberate failures. Its separate demo branch is intentionally failing
and must not be merged into assignment14.

## GitHub Actions pipeline

Workflow: .github/workflows/quality-checks.yml

Workflow name: Assignment 14 Portfolio Checks

The workflow runs on pushes and pull requests. It:

1. Checks out the committed source.
2. Installs locked dependencies with Node.js 24.
3. Runs all quality checks and tests.
4. Builds the production portfolio.
5. Builds Storybook.
6. Builds the Docker image.
7. Starts the required container at port 5575.
8. Checks the HTTP response and compares served project images and logo
   with the committed assets.
9. Checks the working directory.
10. Shows logs and removes the temporary container.

This is a continuous integration and delivery-validation pipeline.
It does not automatically deploy to a public hosting service.

A failed command marks the run as failed. GitHub Actions checks the pushed
snapshot even if a local hook was bypassed.

Branch protection is separate: status checks alone do not prevent pushes
or enforce merge restrictions. Email notifications depend on GitHub settings.

Assignment 14 remote workflow verification is pending publication.

## Manual acceptance checklist

Before submission, check the Docker website at http://localhost:5575:

- All five pages open from navigation.
- Back and Forward work.
- Refreshing /#work keeps the Work page.
- The homepage action opens Work.
- All five project images and the CG logo load.
- Every project link points to the intended repository.
- Resource links open the intended documentation.
- Layout adapts to a narrow screen without page overflow.
- Keyboard focus is visible.
- The skip link moves focus to the main content.
- Text remains readable and is free of draft placeholders.

## Presentation walkthrough

### 1. Start the production site

Open Docker Desktop, then Ubuntu.

```bash
cd ~/projects/gatus_cyrus_ui_garden
docker start gatus_cyrus_coding_assignment14
```

Open http://localhost:5575.

Explain that this is a CRA production build served by Nginx.

### 2. Walk through the portfolio

- Home: introduce the developer and project approach.
- Work: show all five projects, screenshots, technology lists, and links.
- Skills: connect technical skills to specific projects and work experience.
- Resources: explain how documentation relates to the technologies used.
- Developer Setup: explain the editor, terminal, font, and workflow.
- Resize the browser and demonstrate navigation.

### 3. Prove Docker configuration

```bash
docker ps --filter name=gatus_cyrus_coding_assignment14
docker exec gatus_cyrus_coding_assignment14 pwd
curl -I http://127.0.0.1:5575
```

Point out the container name, port, working directory, and HTTP 200 response.

### 4. Show component reuse

```bash
code .
```

Show imports and usage of Button, Label, Text, HeroImage, and Card in App.tsx.
Show the related library folders and portfolio-specific styled wrappers.

### 5. Demonstrate Storybook

```bash
npm run storybook -- --no-open
```

Open http://localhost:6006.
Show the major reused components, their controls, and disabled states.
Press Ctrl+C afterward.

### 6. Demonstrate checks

```bash
npm run check
```

Explain formatting, linting, TypeScript, and the passing tests.
Show .husky/pre-commit.

### 7. Explain the delivery pipeline

Show .github/workflows/quality-checks.yml and its run in GitHub's Actions tab.
Explain that GitHub checks the source on a separate machine and verifies
the production container.

### 8. Show the build process

```bash
npm run build
npm run build-storybook
```

These builds may be prepared before presenting if time is limited.
Show Dockerfile and nginx.conf.

### 9. Finish

```bash
docker stop gatus_cyrus_coding_assignment14
```

## Troubleshooting

### Docker cannot connect

Open Docker Desktop and wait for its engine. For WSL, enable Ubuntu under
Settings > Resources > WSL Integration and open a fresh Ubuntu terminal.

```bash
docker info
```

### Image name entered as a command

gatus_cyrus_assignment14 is an image name, not an executable.
Use it in docker build or docker run as shown above.

### Container does not exist

Use the docker run command to create it before using docker start.

### Port 5575 is occupied

Inspect running containers:

```bash
docker ps
```

Identify the application using the port. Do not stop unrelated containers
without checking what they are.

### Website shows old changes

Rebuild the image and replace the assignment container.
Editing source does not update an existing production container.

### npm reports vulnerabilities

The inherited dependency tree has audit findings.
Passing quality checks does not resolve those findings.

```bash
npm audit
```

Review updates before applying breaking changes.

## Submission

Submit through LEARN:

1. Dockerfile from the assignment14 branch.
2. This README.md.
3. The working assignment14 repository link.

The repository must also contain nginx.conf, package.json, package-lock.json,
source, public images, Storybook configuration, Husky hook, quality
configuration, and the GitHub Actions workflow.

Do not upload node_modules or generated builds.

Confirm the final GitHub Actions result and LEARN submission receipt.
