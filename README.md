# Vision Achiever AI

> Transform your long-term visions into daily actionable tasks

A sophisticated goal management system that helps you break down ambitious visions into achievable goals, milestones, and daily tasks. Built with Next.js 14, TypeScript, PostgreSQL, and designed for production deployment.

[![Next.js](https://img.shields.io/badge/Next.js-14.2+-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3+-blue)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16+-blue)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## Features

### Phase 1 (MVP) - Completed ✓

- **User Authentication**: Secure email/password authentication with NextAuth.js v5
- **Goal Management**: Create, update, and track goals with status management
- **Task Management**: Daily task organization with "Eat the Frog" prioritization
- **Today View**: Focus on today's most important tasks
- **Subscription Tiers**: Free, Starter, Achiever, and Visionary plans
- **Responsive Design**: Beautiful UI built with Tailwind CSS and shadcn/ui
- **API Routes**: RESTful API for all core functionality

### Phase 2 (Planned)

- **AI Features**: Voice input, vision board generation, goal suggestions
- **Pomodoro Timer**: Integrated focus time tracking
- **Analytics Dashboard**: Progress visualization and insights
- **Advanced Planning**: Week view and backlog management
- **Stripe Integration**: Payment processing and subscription management

## Tech Stack

### Frontend

- **Framework**: Next.js 14.2+ (App Router, Server Components)
- **Language**: TypeScript 5.3+
- **UI Library**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS 3.4+
- **State Management**: React hooks + Context
- **Form Handling**: React Hook Form + Zod validation
- **Icons**: Lucide React

### Backend

- **Runtime**: Node.js 20+ LTS
- **Framework**: Next.js 14 API Routes
- **ORM**: Sequelize 6.35+ with TypeScript
- **Database**: PostgreSQL 16+
- **Cache**: Redis 7.2+ (for sessions)
- **Authentication**: NextAuth.js v5

### DevOps

- **Containerization**: Docker + Docker Compose
- **Database Migrations**: Sequelize CLI
- **Linting**: ESLint + Prettier
- **Type Checking**: TypeScript strict mode

## Getting Started

### Prerequisites

- Node.js 20+ LTS
- PostgreSQL 16+
- Redis 7.2+ (optional for development)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd vision-archiver-ai
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/vision_achiever_dev

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Redis (optional for development)
REDIS_URL=redis://localhost:6379
```

4. **Start PostgreSQL and Redis (using Docker)**

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379

5. **Initialize the database**

The database will be created automatically when you run the app for the first time. If you need to create it manually:

```bash
# Create database (if needed)
createdb vision_achiever_dev

# Run migrations (future feature)
npm run db:migrate
```

6. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

### Core Models

- **User**: User accounts with subscription management
- **Vision**: High-level aspirations with AI-generated images
- **Goal**: Measurable objectives linked to visions
- **Milestone**: Steps to achieve goals
- **Task**: Daily actionable items
- **FocusSession**: Pomodoro timer sessions
- **Tag**: Task categorization
- **AIRequest**: AI usage tracking and rate limiting
- **UserPreference**: User settings and preferences

### Relationships

```
User (1) → (N) Vision
Vision (1) → (N) Goal
Goal (1) → (N) Milestone
Goal (1) → (N) Task
Milestone (1) → (N) Task
Task (N) ← → (N) Tag
```

## API Endpoints

### Authentication

```
POST /api/auth/register    - Register new user
POST /api/auth/[...nextauth] - NextAuth endpoints
```

### Goals

```
GET    /api/goals          - List user's goals
POST   /api/goals          - Create new goal
GET    /api/goals/:id      - Get goal details
PATCH  /api/goals/:id      - Update goal
DELETE /api/goals/:id      - Delete goal
```

### Tasks

```
GET    /api/tasks          - List user's tasks
POST   /api/tasks          - Create new task
GET    /api/tasks/:id      - Get task details
PATCH  /api/tasks/:id      - Update task
DELETE /api/tasks/:id      - Delete task
GET    /api/tasks/today    - Get today's tasks
```

## Subscription Tiers

### Free
- 3 active goals
- Unlimited tasks
- Basic features

### Starter ($4.99/month)
- 10 active goals
- 10 AI images/month
- 50 voice inputs/month
- Export data

### Achiever ($9.99/month)
- 50 active goals
- 50 AI images/month
- 200 voice inputs/month
- Priority support

### Visionary ($19.99/month)
- Unlimited everything
- Premium support
- Early access to features

## Project Structure

```
vision-achiever/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── (marketing)/       # Public marketing pages
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── layouts/          # Layout components
│   └── shared/           # Shared components
├── lib/                   # Utility functions
│   ├── validations/      # Zod schemas
│   └── utils.ts          # Helper functions
├── models/                # Sequelize models
├── config/                # Configuration files
├── migrations/            # Database migrations
├── public/                # Static assets
├── types/                 # TypeScript type definitions
└── docker-compose.yml     # Docker configuration
```

## Development Workflow

### Running Tests

```bash
npm test
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Database Operations

```bash
# Run migrations
npm run db:migrate

# Rollback migrations
npm run db:migrate:undo

# Seed database
npm run db:seed

# Reset database
npm run db:reset
```

## Deployment

### Environment Variables (Production)

Ensure all environment variables are set in your production environment:

- `DATABASE_URL`: Production PostgreSQL connection string
- `NEXTAUTH_SECRET`: Strong secret for session encryption
- `NEXTAUTH_URL`: Production domain URL
- `REDIS_URL`: Production Redis connection string

### Build

```bash
npm run build
npm start
```

### Recommended Platforms

- **Frontend**: Vercel
- **Database**: Railway, Supabase, or AWS RDS
- **Redis**: Upstash or Redis Cloud

## Security

- Password hashing with bcrypt
- JWT session management
- CSRF protection
- Input validation with Zod
- SQL injection prevention (Sequelize ORM)
- Rate limiting on API endpoints
- Secure environment variable handling

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Roadmap

### Q1 2025
- ✅ MVP Release (Phase 1)
- [ ] Stripe payment integration
- [ ] Email notifications
- [ ] Mobile responsive improvements

### Q2 2025
- [ ] AI voice input (Spark AI)
- [ ] AI vision board generation
- [ ] AI goal suggestions
- [ ] Pomodoro timer integration

### Q3 2025
- [ ] Mobile apps (iOS/Android)
- [ ] Team collaboration features
- [ ] Advanced analytics
- [ ] API for third-party integrations

## Support

For support, email support@visionachiever.com or open an issue on GitHub.

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [NextAuth.js](https://next-auth.js.org/)
- [Sequelize](https://sequelize.org/)

---

Built with ❤️ by the Vision Achiever team
