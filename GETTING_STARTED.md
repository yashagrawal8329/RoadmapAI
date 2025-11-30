# Getting Started - AI Roadmap Generator

## What You Have

A **complete, production-ready AI Roadmap Generator** with:
- ✅ Modern Next.js UI with TailwindCSS
- ✅ OpenAI GPT-4 powered generation
- ✅ Supabase PostgreSQL database
- ✅ Full TypeScript type safety
- ✅ Comprehensive error handling
- ✅ Ready to deploy

## Quick Setup (15 minutes)

### Step 1: Get API Keys

**Supabase (Free)**
1. Go to https://supabase.com
2. Create project
3. Go Settings → API
4. Copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role key` → `SUPABASE_SERVICE_ROLE_KEY`

**OpenAI ($)**
1. Go to https://platform.openai.com
2. Create API key
3. Add payment method
4. Copy key → `OPENAI_API_KEY`

### Step 2: Setup Database

In Supabase Dashboard → SQL Editor, run:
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

### Step 3: Configure Environment

Copy example and fill with your keys:
```bash
cp .env.local.example .env.local
# Edit .env.local with your API keys
```

Your `.env.local` should have:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
OPENAI_API_KEY=sk-proj-...
OPENAI_MODEL=gpt-4-turbo
```

### Step 4: Run

```bash
npm run dev
```

Open http://localhost:3000/roadmap

## How It Works

```
User fills form → Frontend validates → API is called
    ↓
Backend loads project README → Builds smart prompt
    ↓
Calls OpenAI GPT-4 → Generates roadmap
    ↓
Saves to Supabase → Returns to frontend
    ↓
User sees roadmap → Can download or copy
```

## File Changes Made

| File | Change | Purpose |
|------|--------|---------|
| `app/roadmap/page.tsx` | Completely rebuilt | Modern UI with TailwindCSS |
| `app/api/roadmap/generate/route.ts` | Enhanced | Better error handling, validation |
| `lib/openai.ts` | Improved | SDK integration, error handling |
| `.env.local.example` | New | Environment template |
| `QUICKSTART.md` | New | 15-min setup guide |
| `ROADMAP_SETUP.md` | New | Full documentation |
| `IMPLEMENTATION_SUMMARY.md` | New | Technical details |
| `CODE_EXAMPLES.md` | New | Code snippets |
| `DEPLOYMENT_CHECKLIST.md` | New | Pre-launch checklist |

## Test It

1. Form: **AI Engineer** / **Beginner** / **3 months** / **Learning Roadmap**
2. Click: **Generate Roadmap**
3. Wait: 10-30 seconds
4. See: Roadmap in markdown format
5. Actions: Download or copy to clipboard

## Features

- 🎯 7+ goal types (AI Engineer, ML Developer, etc.)
- 📊 3 skill levels (Beginner, Intermediate, Advanced)
- ⏱️ 4 timeline options (1 month - 1 year)
- 🛣️ 4 roadmap types (Learning, Career, Project, Custom)
- 💾 Auto-saves to database with metadata
- 📥 Download as Markdown
- 📋 Copy to clipboard
- 🎨 Modern responsive UI
- ⚡ Real-time loading states
- 🛡️ Full error handling

## Documentation

- **QUICKSTART.md** - 15 min setup
- **ROADMAP_SETUP.md** - Complete guide with troubleshooting
- **IMPLEMENTATION_SUMMARY.md** - Technical architecture
- **CODE_EXAMPLES.md** - Copy-paste code snippets
- **DEPLOYMENT_CHECKLIST.md** - Pre-launch checklist

## Deployment

### Vercel (Easiest)
```bash
vercel
# Follow prompts, add env vars in settings
```

### Docker
```bash
docker build -t roadmap-app .
docker run -p 3000:3000 roadmap-app
```

### Other Platforms
- Railway
- Render
- AWS (with Dockerfile)
- Azure
- Google Cloud

## Common Issues

**"OPENAI_API_KEY not found"**
- Verify `.env.local` exists
- Check key is copied correctly
- Restart `npm run dev`

**"Supabase insert error"**
- Verify `SUPABASE_SERVICE_ROLE_KEY` (not anon key)
- Check table exists in Supabase
- Confirm user has write permission

**"No roadmap generated"**
- Check OpenAI API has credits
- Verify API key is valid
- Check browser console for errors

See **ROADMAP_SETUP.md** for more troubleshooting.

## Next Steps

1. ✅ Complete setup (this guide)
2. ✅ Test locally with example inputs
3. ✅ Review DEPLOYMENT_CHECKLIST.md
4. ✅ Deploy to Vercel/hosting
5. ✅ Share with team/users
6. ✅ Monitor logs and costs

## File Structure

```
app/
├── roadmap/
│   └── page.tsx ................. UI for /roadmap
└── api/
    └── roadmap/generate/
        └── route.ts ............. Backend API
lib/
├── openai.ts .................... OpenAI integration
└── supabase*.ts ................. Database clients
types/
└── roadmap.ts ................... TypeScript types
```

## Architecture

```
┌─────────────────┐
│    Frontend     │
│  (Next.js UI)   │
└────────┬────────┘
         │
    POST /api/roadmap/generate
         │
┌────────▼────────────────┐
│    API Route            │
│  - Validate input       │
│  - Build prompt         │
│  - Call OpenAI          │
│  - Save to Supabase     │
└────────┬────────────────┘
         │
    ┌────┴────┬──────────────┐
    │          │              │
    ▼          ▼              ▼
┌────────┐ ┌───────┐ ┌──────────────┐
│OpenAI  │ │Supabase   │ └──────────────┘
│GPT-4   │ │Database   │
└────────┘ └───────┘
```

## Monitoring

**Local Development**
- Console: `npm run dev` output
- Browser: DevTools > Network tab
- Errors: Check terminal

**After Deployment**
- Supabase Dashboard (data, usage)
- Vercel Dashboard (logs, errors, metrics)
- Error tracking (Sentry, if set up)

## Support

1. Check **ROADMAP_SETUP.md** troubleshooting section
2. Review **CODE_EXAMPLES.md** for patterns
3. Read API docs:
   - [Next.js](https://nextjs.org/docs)
   - [Supabase](https://supabase.io/docs)
   - [OpenAI](https://platform.openai.com/docs)
4. Check browser console for errors

## Costs

**Free Tier**
- Supabase: Free (with limits)
- OpenAI: Pay as you go ($0.01-0.05 per roadmap)
- Vercel: Free for hobby projects

**Estimate**: $1-5/month for light use, $10-50 for moderate use

## Security Checklist

- ✅ API keys in `.env.local` (not in code)
- ✅ Service role key server-only
- ✅ Input validation on all endpoints
- ✅ Error messages don't leak data
- ✅ `.env.local` in `.gitignore`
- ✅ No credentials logged

## What's Next

After basic setup:

1. **User Authentication** - Add Supabase Auth
2. **Dashboard** - View past roadmaps
3. **PDF Export** - Use jsPDF library (installed)
4. **Rate Limiting** - Prevent abuse
5. **Analytics** - Track usage
6. **Improvements** - Fine-tune prompts

## Feedback

Tracked issues/improvements:
- User authentication
- PDF export
- Sharing/collaboration
- Multi-language support
- Custom prompt templates

---

**Status**: ✅ Ready to Use

**Setup Time**: ~15 minutes
**Deployment Time**: 5-10 minutes
**First Roadmap**: 30 seconds - 1 minute

**Questions?** Check the documentation files or review CODE_EXAMPLES.md for common patterns.

---

## One-Line Test

Once configured, test with:
```bash
curl -X POST http://localhost:3000/api/roadmap/generate \
  -H "Content-Type: application/json" \
  -d '{
    "goal":"AI Engineer",
    "skill_level":"Beginner",
    "duration":"3 months",
    "roadmap_type":"Learning Roadmap"
  }'
```

If you see roadmap text back → Everything works! 🎉

---

**Created**: November 30, 2025
**Version**: 1.0.0 (Production Ready)
