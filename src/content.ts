export const LOOP_BE_GITHUB = 'https://github.com/rahulsk666/loop-be'
export const LOOP_GITHUB = 'https://github.com/rahulsk666/loop'

export const site = {
  name: 'Loop',
  tagline: 'A simple CRM, built in the open.',
  description:
    'Loop is a lightweight CRM effort. Today the backend stores and serves contacts over a REST API with PostgreSQL persistence.',
  heroSubtext:
    'A learning-friendly Spring Boot API with room to grow. Explore the code on GitHub and run it locally from the repository README.',
  whatLoopDoes: [
    'Loop pairs a React frontend with loop-be, a simple CRM API for learning Spring Boot.',
    'Right now you can create, list, update, and delete contacts—with optional phone and company name—via REST.',
    'Companies, deals, activities, and authentication are not part of the stack yet.',
  ],
  features: [
    {
      title: 'Contact records',
      body: 'Manage people with first name, last name, email, optional phone, and company name. Emails are stored in lowercase and must be unique.',
    },
    {
      title: 'REST API',
      body: 'Full CRUD on /api/contacts. List endpoints support pagination and sorting via standard query parameters.',
    },
    {
      title: 'Developer-ready',
      body: 'OpenAPI docs (Swagger UI), Docker Compose for PostgreSQL, Flyway migrations, and actuator health checks—documented in the loop-be README.',
    },
  ],
  cta: {
    primaryLabel: 'View on GitHub',
    secondaryLabel: 'See features',
    footnote: 'Clone loop-be and follow the README to run the API locally (./mvnw spring-boot:run with Docker for Postgres).',
  },
  footer: {
    license: 'MIT',
    year: new Date().getFullYear(),
  },
} as const