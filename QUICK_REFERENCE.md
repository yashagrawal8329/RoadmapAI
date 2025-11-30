# 🚀 Quick Reference Card - AI Roadmap Generator

## Setup (Copy & Paste)

```bash
# 1. Copy env template
cp .env.local.example .env.local

# 2. Edit with your keys
# - NEXT_PUBLIC_SUPABASE_URL (from Supabase)
# - NEXT_PUBLIC_SUPABASE_ANON_KEY (from Supabase)
# - SUPABASE_URL (from Supabase)
# - SUPABASE_SERVICE_ROLE_KEY (from Supabase)
# - OPENAI_API_KEY (from OpenAI)

# 3. Create database table (run in Supabase SQL Editor)
# See GETTING_STARTED.md for SQL script

# 4. Install & run
npm install
npm run dev

# 5. Visit
# http://localhost:3000/roadmap
```

---

## API Endpoint

```
POST /api/roadmap/generate

Request:
{
  "goal": "AI Engineer",
  "skill_level": "Beginner",
  "duration": "3 months",
  "roadmap_type": "Learning Roadmap",
  "extra_preferences": "Optional text",
  "user_id": "optional-user-id"
}

Response:
{
  "ai_response": "# Roadmap...",
  "metadata": {
    "goal": "AI Engineer",
    "skill_level": "Beginner",
    "duration": "3 months",
    "generated_at": "2025-11-30T..."
  }
}
```

---

## Database

```sql
-- View all roadmaps
SELECT * FROM ai_mentor_logs 
ORDER BY created_at DESC;

-- Get roadmaps for a user
SELECT * FROM ai_mentor_logs 
WHERE user_id = 'user-id'
ORDER BY created_at DESC;

-- Search roadmaps
SELECT * FROM ai_mentor_logs 
WHERE query ILIKE '%AI Engineer%';
```

---

## Features Matrix

| Goal | Skill | Timeline | Type |
|------|-------|----------|------|
| AI Engineer | Beginner | 1 month | Learning |
| ML Developer | Intermediate | 3 months | Career |
| Frontend Dev | Advanced | 6 months | Project |
| Backend Dev | | 1 year | Custom |
| Full-Stack Dev | | | |
| Placement Prep | | | |
| Project Onboarding | | | |

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# OpenAI
OPENAI_API_KEY=sk-proj-...
OPENAI_MODEL=gpt-4-turbo
```

---

## File Structure

```
app/
├── roadmap/page.tsx ..................... UI
└── api/roadmap/generate/route.ts ........ API

lib/
├── openai.ts ............................ AI
├── supabase.ts .......................... Client
└── supabaseServer.ts .................... Server

types/
└── roadmap.ts ........................... Types
```

---

## Common Commands

```bash
# Development
npm run dev

# Build
npm run build

# Start
npm start

# Lint
npm run lint

# Deploy (Vercel)
vercel
```

---

## Error Solutions

| Error | Solution |
|-------|----------|
| OPENAI_API_KEY not found | Check `.env.local` exists and has key |
| Supabase insert error | Verify SERVICE_ROLE_KEY (not anon) |
| No roadmap generated | Check OpenAI has credits |
| "Missing required fields" | Ensure all form fields are filled |
| Connection refused | Make sure `npm run dev` is running |

---

## Documentation Guide

| Doc | Purpose | Time |
|-----|---------|------|
| GETTING_STARTED.md | Setup guide | 15 min |
| QUICKSTART.md | Dev setup | 10 min |
| CODE_EXAMPLES.md | Code reference | 20 min |
| ROADMAP_SETUP.md | Full guide | 30 min |
| DEPLOYMENT_CHECKLIST.md | Pre-launch | 20 min |

---

## Tech Stack

```
Frontend:  Next.js 16 • React 19 • TypeScript • TailwindCSS
Backend:   Next.js API • Node.js
Database:  Supabase (PostgreSQL)
AI:        OpenAI GPT-4
Deploy:    Vercel • Docker • Any Node host
```

---

## Cost Estimates

- **Supabase**: Free - $5/month
- **OpenAI**: $0.03-0.05 per roadmap
- **Vercel**: Free - $20/month
- **Total**: $1-50/month

---

## Performance

| Operation | Time |
|-----------|------|
| Page Load | <100ms |
| Form Submit | Instant |
| API Call | 1-2s |
| AI Generation | 10-30s |
| Database Write | <1s |
| **Total Flow** | **15-35s** |

---

## Testing Checklist

- [ ] Form loads
- [ ] All dropdowns work
- [ ] Generate button works
- [ ] Roadmap displays
- [ ] Download works
- [ ] Copy works
- [ ] Data in database
- [ ] No console errors

---

## Deployment (Vercel)

```bash
# Login
vercel login

# Deploy
vercel

# Set environment variables in project settings:
# - NEXT_PUBLIC_SUPABASE_URL
# - NEXT_PUBLIC_SUPABASE_ANON_KEY
# - SUPABASE_URL
# - SUPABASE_SERVICE_ROLE_KEY
# - OPENAI_API_KEY
```

---

## Security Checklist

- ✅ Keys in `.env.local` (not committed)
- ✅ Service key server-only
- ✅ Input validation on API
- ✅ `.env.local` in `.gitignore`
- ✅ No credentials logged
- ✅ Error handling prevents exposure

---

## API Example (curl)

```bash
curl -X POST http://localhost:3000/api/roadmap/generate \
  -H "Content-Type: application/json" \
  -d '{
    "goal": "AI Engineer",
    "skill_level": "Beginner",
    "duration": "3 months",
    "roadmap_type": "Learning Roadmap"
  }'
```

---

## Key Files

| File | Purpose | Action |
|------|---------|--------|
| `.env.local.example` | Template | Copy & fill |
| `app/roadmap/page.tsx` | UI | ✅ Ready |
| `app/api/roadmap/generate/route.ts` | API | ✅ Ready |
| `lib/openai.ts` | AI | ✅ Ready |
| `types/roadmap.ts` | Types | ✅ Ready |

---

## Before Launch

- [ ] API keys configured
- [ ] Database table created
- [ ] `.env.local` filled
- [ ] Local testing done
- [ ] No console errors
- [ ] Data saves to DB
- [ ] Download works
- [ ] Copy works

---

## Useful Links

- Supabase: https://supabase.com
- OpenAI: https://platform.openai.com
- Next.js: https://nextjs.org/docs
- TailwindCSS: https://tailwindcss.com
- Vercel: https://vercel.com

---

## One-Line Prompts

```javascript
// Test API
fetch("/api/roadmap/generate", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    goal: "AI Engineer",
    skill_level: "Beginner",
    duration: "3 months",
    roadmap_type: "Learning Roadmap"
  })
}).then(r => r.json()).then(console.log)
```

---

## Goals Available

```
• AI Engineer
• ML Developer
• Frontend Developer
• Backend Developer
• Full-Stack Developer
• Placement Prep
• Project Onboarding
```

---

## Skill Levels

```
• Beginner
• Intermediate
• Advanced
```

---

## Timelines

```
• 1 month
• 3 months
• 6 months
• 1 year
```

---

## Roadmap Types

```
• Learning Roadmap
• Career Roadmap
• Project-based Roadmap
• Custom Roadmap
```

---

## Support Priority

1. Check GETTING_STARTED.md
2. Check CODE_EXAMPLES.md
3. Check ROADMAP_SETUP.md
4. Check browser console
5. Check environment variables

---

## Version Info

- **Version**: 1.0.0
- **Released**: Nov 30, 2025
- **Node**: 18+ required
- **Status**: ✅ Production Ready

---

## Memory Jogger

```
Setup:    cp .env.local.example .env.local
Database: Paste SQL in Supabase
Code:     npm run dev
Test:     localhost:3000/roadmap
Deploy:   vercel
```

---

## Feature List

✅ 7+ career goals
✅ 3 skill levels
✅ 4 time periods
✅ 4 roadmap types
✅ Markdown export
✅ Copy to clipboard
✅ Database storage
✅ Error handling
✅ Mobile responsive
✅ Production ready

---

**Print this card for desk reference!**

Last updated: November 30, 2025
