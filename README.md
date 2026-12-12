# Jose Perez Guerrero — Professional Portfolio

**Engineering. Analytics. Finance.**

A modern, responsive professional portfolio showcasing my experience in software engineering, solutions engineering, data analytics, and financial modeling.

The portfolio reflects my multidisciplinary approach to solving business challenges by combining technology, analytical thinking, and financial analysis.

## Live Website

[https://jperezguerrero.com](https://jperezguerrero.com)

## Overview

This portfolio highlights my professional experience, technical expertise, independent projects, and ongoing professional development in finance.

It is designed around three core disciplines:

- **Engineering** — Building scalable applications, integrating systems, and delivering reliable technology solutions.
- **Analytics** — Transforming complex data into meaningful insights that support business decisions.
- **Finance** — Developing expertise in financial modeling, corporate finance, forecasting, and business performance.

## Features

- Modern, responsive user interface
- Type-safe component architecture
- Centralized content configuration
- Reusable components and design tokens
- Professional experience timeline
- Categorized technical expertise
- Dedicated finance and business section
- Filterable project portfolio
- Expandable project case studies
- Multiple downloadable PDF résumés
- Keyboard-accessible interactive components
- Reduced-motion support
- Search engine metadata
- Automated sitemap and robots.txt generation
- Vercel Analytics integration

## Technology Stack

| Category           | Technology                               |
| ------------------ | ---------------------------------------- |
| Framework          | Next.js 16                               |
| UI Library         | React 19                                 |
| Language           | TypeScript 6                             |
| Styling            | Styled Components 6                      |
| Typography         | Geist Sans, Geist Mono                   |
| Icons              | React Icons                              |
| Animations         | IntersectionObserver, Web Animations API |
| Image Optimization | Next.js Image, Sharp                     |
| Code Quality       | ESLint 9, Prettier                       |
| Package Manager    | npm                                      |
| Runtime            | Node.js 26                               |
| SEO                | Next.js, next-sitemap                    |
| Analytics          | Vercel Analytics                         |
| Hosting            | Vercel                                   |

## Project Architecture

The application uses the Next.js Pages Router with a modular, component-based architecture.

```text
Portfolio2.0/
├── public/
│   ├── projects/
│   └── resumes/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── config/
│   ├── hooks/
│   ├── pages/
│   ├── styles/
│   ├── types/
│   └── utils/
├── eslint.config.mjs
├── next.config.js
├── next-sitemap.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── LICENSE
└── README.md
```

### Architecture Principles

- Separation of content, presentation, and application logic
- Reusable and strongly typed components
- Centralized design tokens and theme configuration
- Configuration-driven portfolio content
- Responsive and accessible interface design
- Maintainable and scalable project organization
- Minimal unnecessary dependencies

## Getting Started

### Prerequisites

- Node.js 26.x
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/pjose92/Portfolio2.0.git
cd Portfolio2.0
```

Repository access is required because this repository is private.

Install dependencies using the committed lockfile:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command               | Description                                                   |
| --------------------- | ------------------------------------------------------------- |
| `npm run dev`         | Start the development server                                  |
| `npm run build`       | Create an optimized production build and generate the sitemap |
| `npm run start`       | Run the production server                                     |
| `npm run lint`        | Run ESLint across the project                                 |
| `npm run typecheck`   | Generate Next.js route types and validate TypeScript          |
| `npm run format`      | Format supported source and documentation files               |
| `npm run lint-staged` | Run configured checks on staged files                         |
| `npm audit`           | Check dependencies for known security vulnerabilities         |

## Content Management

Portfolio content is maintained separately from presentation components.

Most content updates can be made directly within the `src/config/` directory.

| Configuration             | Purpose                                                       |
| ------------------------- | ------------------------------------------------------------- |
| `brandingData.ts`         | Professional identity, headline, positioning, and SEO content |
| `aboutData.ts`            | Professional introduction and core competencies               |
| `contactData.ts`          | Contact information, location, and availability               |
| `experienceData.ts`       | Professional experience and responsibilities                  |
| `financeData.ts`          | Finance education, competencies, and financial projects       |
| `projectData.ts`          | Software engineering and analytics projects                   |
| `resumeData.ts`           | Available professional résumés                                |
| `techStack.ts`            | Technical skills and technology categories                    |
| `navLinksData.ts`         | Portfolio navigation                                          |
| `socialMediaLinksData.ts` | Professional social profiles                                  |
| `metaConfig.ts`           | Search engine and social metadata                             |

### Adding a Project

Projects are defined in `src/config/projectData.ts`.

Each project supports:

- Unique identifier
- Project title and category
- Description
- Optional preview image
- Technology and competency tags
- Repository and live demonstration links
- Featured project status
- Publication status
- Optional structured case study

Example:

```typescript
{
  id: "example-project",
  title: "Example Analytics Project",
  type: "Data Analytics",
  description: "An independent analytical project.",
  caseStudy: {
    objective: "Define the analytical objective.",
    approach: "Describe the analytical methodology.",
    implementation: "Explain the tools and implementation.",
    outcome: "Describe the completed deliverable.",
  },
  tags: [
    {
      id: "example-python",
      name: "Python",
    },
  ],
  featured: false,
  status: "pending",
}
```

Project categories include:

- Software Engineering
- Data Analytics
- Finance

### Adding a Financial Project

Financial projects are maintained in `src/config/financeData.ts`.

The shared project configuration automatically converts financial projects into the portfolio project format.

This allows financial projects to appear in both the Finance section and the filterable Projects section without duplicating their configuration.

Projects without a published repository URL are marked as pending publication.

### Adding or Updating a Résumé

PDF résumés are stored in:

```text
public/resumes/
```

Currently supported professional résumés:

- Software Engineer
- Solutions Engineer
- Software Engineer — AEM

To add another résumé:

1. Export the résumé as a PDF.
2. Place the PDF inside `public/resumes/`.
3. Add the corresponding entry to `src/config/resumeData.ts`.
4. Verify that the configured URL matches the PDF filename.
5. Test the résumé selector and PDF link.

The reusable résumé selector automatically displays configured résumés in both the Hero and Contact sections.

Only documents approved for public access should be placed in the public directory.

## Design System

The portfolio uses a centralized design system built with Styled Components.

The design system includes:

- Color palette
- Typography scale
- Spacing scale
- Border radius tokens
- Shadow tokens
- Responsive breakpoints
- Layout constraints
- Global styles
- Reusable interface components

### Color Palette

| Token          | Color     |
| -------------- | --------- |
| Background     | `#FFFFFF` |
| Surface        | `#F8FAFC` |
| Primary Text   | `#0F172A` |
| Secondary Text | `#475569` |
| Muted Text     | `#64748B` |
| Primary Accent | `#2563EB` |
| Border         | `#E2E8F0` |
| Success        | `#15803D` |

### Typography

- **Geist Sans** — Primary interface and content typography
- **Geist Mono** — Technical labels and supporting metadata

## Accessibility

Accessibility considerations include:

- Semantic HTML elements
- Keyboard navigation
- Visible keyboard focus indicators
- Descriptive accessible labels
- Responsive layouts
- Native expandable case studies
- Reduced-motion preferences
- Alternative text for project images
- Accessible mobile navigation

Accessibility is an ongoing development priority.

## Environment Configuration

The production website URL defaults to:

```text
https://jperezguerrero.com
```

To override the site URL locally, create a `.env.local` file:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Private keys, credentials, authentication tokens, and other secrets must never be committed to the repository or exposed through client-side configuration.

## Production Build

Validate the application before deployment:

```bash
npm run typecheck
npm run lint
npm run build
npm audit
```

Run the production application locally:

```bash
npm run start
```

The post-build process generates the sitemap and robots.txt using `next-sitemap`.

## Deployment

The portfolio is hosted on Vercel.

### Deployment Configuration

| Setting           | Value                |
| ----------------- | -------------------- |
| Framework         | Next.js              |
| Node.js Version   | 26.x                 |
| Install Command   | `npm ci`             |
| Build Command     | `npm run build`      |
| Production Branch | `main`               |
| Production Domain | `jperezguerrero.com` |

Feature branches are used for development and reviewed through pull requests before merging into the production branch.

## Development Roadmap

### Completed Improvements

- Security and environment configuration modernization
- Dependency modernization
- Next.js and React upgrades
- TypeScript migration
- Modular application architecture
- Reusable component architecture
- Centralized design system
- Responsive UI redesign
- Professional branding modernization
- Finance and business positioning
- Expandable project case studies
- Multiple résumé support

## Performance, Accessibility & SEO

The portfolio is optimized for performance, accessibility,
maintainability, and search engine discoverability.

### Performance

- WebP-optimized project images using Sharp.
- 94.4% reduction in active project image storage.
- Removal of unused dependencies and legacy assets.
- Native IntersectionObserver and Web Animations API.
- Next.js automatic image optimization.
- Optimized Geist Sans and Geist Mono fonts.
- Server-side rendering of Styled Components.

### Accessibility

- Semantic HTML structure.
- Keyboard-accessible navigation and interactive components.
- Visible keyboard focus indicators.
- Reduced-motion preference support.
- Responsive layouts across mobile and desktop devices.
- Accessible project filters and expandable case studies.

### Search Engine Optimization

- Centralized metadata configuration.
- Consistent canonical production URLs.
- Open Graph and Twitter/X sharing metadata.
- Dedicated 1200 × 630 social sharing image.
- Person, WebSite, and ProfilePage JSON-LD structured data.
- Automated sitemap and robots.txt generation.
- Modern SVG and PNG favicons.

### Security

- HTTP security headers.
- Disabled framework identification header.
- Removal of obsolete Ethereum configuration.
- No known dependency vulnerabilities at the latest audit.

### Analytics

Production traffic is monitored using Vercel Web Analytics.

### Lighthouse Audit

Local production build audited on December 12, 2026,
using Lighthouse 13.5.0 and Chromium 158.

| Category       | Mobile | Desktop |
| -------------- | -----: | ------: |
| Performance    |     95 |     100 |
| Accessibility  |    100 |     100 |
| Best Practices |     96 |      96 |
| SEO            |    100 |     100 |

Performance measurements may vary depending on
network conditions, hardware, browser configuration,
and deployment environment.

Production deployment results are validated separately.

### Planned Improvements

- Performance optimization
- Project image optimization
- Accessibility auditing
- Technical SEO improvements
- Additional financial modeling projects
- Financial planning and analysis projects
- Finance systems and reporting projects
- Additional automated quality checks

## Author

**Jose Perez Guerrero**

Software Engineer | Solutions Engineer

Engineering · Analytics · Finance

Based in Chicago, Illinois.

- [Professional Portfolio](https://jperezguerrero.com)
- [GitHub](https://github.com/pjose92)

## License

See the [LICENSE](./LICENSE) file for licensing information.
