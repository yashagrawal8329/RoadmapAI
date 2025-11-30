# AI Roadmap Generator - Setup Guide

## Overview
This is a complete AI-powered roadmap generator built with:
- **Frontend**: Next.js 16 (App Router) + React + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI (GPT-4)

The system generates personalized learning roadmaps and stores them in `ai_mentor_logs` table.

## Features
✓ 7+ goal types (AI Engineer, ML Developer, Placement Prep, Project Onboarding, etc.)
✓ 3 skill levels (Beginner, Intermediate, Advanced)
✓ 4 timeline options (1 month to 1 year)
✓ 4 roadmap types (Learning, Career, Project-based, Custom)
✓ Download as Markdown
✓ Copy to clipboard
✓ Auto-saves to Supabase with metadata
✓ Modern TailwindCSS UI with responsive design
✓ Real-time loading state with spinner

## Prerequisites
- Node.js 18+ and npm/yarn
- Supabase account (free tier works)
- OpenAI API key (ChatGPT+ account or API credits)

## Installation

### 1. Clone & Install
```bash
npm install
```

### 2. Supabase Setup

#### Create the `ai_mentor_logs` table:
```sql
create table ai_mentor_logs (
  id bigserial primary key,
  user_id uuid,
  query text not null,
  ai_response text not null,
  context_type text default 'roadmap',
  metadata jsonb,
  created_at timestamp with time zone default now()
);

create index idx_ai_logs_user on ai_mentor_logs(user_id);
create index idx_ai_logs_context on ai_mentor_logs(context_type);
```

#### Get your credentials:
1. Go to [supabase.com](https://supabase.com)
2. Create a new project (or use existing)
3. Go to **Settings → API**
4. Copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY`

### 3. OpenAI Setup

1. Go to [platform.openai.com](https://platform.openai.com)
2. Create API key or use existing
3. Copy to `OPENAI_API_KEY`

### 4. Environment Variables

Copy `.env.local.example` to `.env.local`:
```bash
cp .env.local.example .env.local
```

Fill in your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_URL=your-supabase-url
SUPABASE_SERVICE_ROLE_KEY=your-service-key
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4-turbo
```

### 5. Run Development Server
```bash
npm run dev
```

Visit: http://localhost:3000/roadmap

## File Structure

```
app/
├── api/
│   └── roadmap/
│       └── generate/
│           └── route.ts           # Backend API
├── roadmap/
│   └── page.tsx                   # Main UI
├── layout.tsx
├── globals.css
└── page.tsx                       # Home page

lib/
├── openai.ts                      # OpenAI integration
├── supabase.ts                    # Client-side Supabase
└── supabaseServer.ts              # Server-side Supabase

types/
└── roadmap.ts                     # TypeScript types
```

## API Endpoint

### POST `/api/roadmap/generate`

**Request:**
```json
{
  "goal": "AI Engineer",
  "skill_level": "Beginner",
  "duration": "3 months",
  "roadmap_type": "Learning Roadmap",
  "extra_preferences": "Focus on LLMs and prompt engineering",
  "user_id": "user-123",
  "project_hierarchy": "README content..."
}
```

**Response:**
```json
{
  "ai_response": "# AI Engineer Roadmap\n\n## Phase 1...",
  "metadata": {
    "goal": "AI Engineer",
    "skill_level": "Beginner",
    "duration": "3 months",
    "roadmap_type": "Learning Roadmap",
    "extra_preferences": "Focus on LLMs...",
    "generated_at": "2025-11-30T10:15:30.000Z"
  }
}
```

## Database Schema

```sql
ai_mentor_logs:
  id: bigint (primary key)
  user_id: uuid (nullable)
  query: text (user goal + roadmap type)
  ai_response: text (full markdown roadmap)
  context_type: text ('roadmap')
  metadata: jsonb (user inputs + generated_at)
  created_at: timestamp (auto)
```

## Features Implementation

### Frontend (`/roadmap`)
- Form with dropdowns for goal, skill level, duration, roadmap type
- Optional preferences textarea
- Read-only project context from README.md
- Real-time loading state
- Generated roadmap display with markdown rendering
- Download as Markdown button
- Copy to clipboard button
- Metadata viewer

### Backend (`/api/roadmap/generate`)
1. **Validation**: Check required fields
2. **Context Loading**: Read README.md for project context
3. **Prompt Building**: Craft detailed prompt with user input + project context
4. **AI Generation**: Call OpenAI GPT-4
5. **Database Storage**: Save to `ai_mentor_logs` with metadata
6. **Error Handling**: Graceful fallbacks if Supabase fails

### Error Handling
- Missing env vars → Clear error message
- Missing fields → 400 Bad Request
- OpenAI rate limit → Specific user message
- Supabase connection fails → Continues without storing
- Empty AI response → Explicit error

## Customization

### Change AI Model
Edit `lib/openai.ts`:
```typescript
const model = process.env.OPENAI_MODEL || "gpt-3.5-turbo"; // Change default
```

### Add Custom Goals
Edit `app/roadmap/page.tsx`:
```typescript
<option>Your Custom Goal</option>
```

### Modify Prompt Structure
Edit `app/api/roadmap/generate/route.ts` → `buildPrompt()` function

### Update Database Schema
1. Go to Supabase Dashboard
2. Modify `ai_mentor_logs` table
3. Update `RoadmapInput` type in `types/roadmap.ts`

## Deployment

### Vercel (Recommended)
```bash
vercel
# Follow prompts, add env variables in project settings
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "start"]
```

## Troubleshooting

### "Missing required fields"
- Ensure all form fields are filled
- Check API payload

### "Supabase insert error"
- Verify `SUPABASE_SERVICE_ROLE_KEY` is correct
- Check table exists: `select count(*) from ai_mentor_logs;`
- Check user has write permission

### "OpenAI error: 401"
- Verify `OPENAI_API_KEY` is correct
- Check API key has not expired

### "OpenAI error: 429"
- Rate limited. Wait a minute and retry
- Upgrade API plan if needed

### Roadmap not displaying
- Check browser console for errors
- Verify OpenAI returned valid content
- Try simpler prompt preferences

## Production Checklist

- [ ] Environment variables set in hosting platform
- [ ] Supabase table created with proper indexes
- [ ] OpenAI API key configured and funded
- [ ] Error logging configured (Sentry/DataDog)
- [ ] Rate limiting added (for free tier)
- [ ] Database backups enabled
- [ ] CORS configured if needed
- [ ] Auth system integrated (optional)

## Support

For issues:
1. Check logs: `npm run dev` console output
2. Verify `.env.local` has all required keys
3. Test API directly: `POST /api/roadmap/generate`
4. Check Supabase dashboard for errors

## License

MIT
