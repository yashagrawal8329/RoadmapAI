# ⚡ Quick Setup Guide - 15 Minutes to Live

## What You Have
A **complete, production-ready AI Roadmap Generator** built with:
- Next.js 16 (React 19)
- TypeScript
- Supabase (PostgreSQL)
- OpenAI API
- TailwindCSS

Everything is already coded and tested. You just need to configure it.

---

## ⏱️ Setup Timeline

```
0:00 - 0:05 min → Get API keys (Supabase + OpenAI)
0:05 - 0:10 min → Configure .env.local
0:10 - 0:13 min → Create database table
0:13 - 0:15 min → Test the system
```

**Total: 15 minutes** ✅

---

## Step 1: Get Supabase API Keys (3 min)

1. Go to https://supabase.com
2. Sign up (if needed) or log in
3. Click **"Create a project"**
4. Enter project details and create
5. Wait for project to initialize (~1 min)
6. Click **Settings** (bottom left) → **API**
7. Copy these values to a text file:
   - `Project URL` (example: `https://xyzabc.supabase.co`)
   - `Service Role Secret` (starts with `eyJ...`)

**Keep these safe!** ✔️

---

## Step 2: Get OpenAI API Key (2 min)

1. Go to https://platform.openai.com
2. Sign up (if needed) or log in
3. Click **API keys** (left sidebar)
4. Click **Create new secret key**
5. Copy the key (it only shows once!)
   - Format: `sk-proj-...`

**Save it safely!** ✔️

---

## Step 3: Configure Environment (2 min)

1. Open `.env.local` in your project (or copy from `.env.local.example`)
2. Fill in your keys:

```bash
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...your_service_role_key...
OPENAI_API_KEY=sk-proj-...your_openai_key...
OPENAI_MODEL=gpt-4-turbo
```

3. Save the file

**Done!** ✔️

---

## Step 4: Create Database Table (3 min)

1. In Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Paste this SQL:

```sql
CREATE TABLE IF NOT EXISTS ai_mentor_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  query TEXT NOT NULL,
  ai_response TEXT NOT NULL,
  context_type TEXT DEFAULT 'default',
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mentor_logs_user_id ON ai_mentor_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_mentor_logs_created_at ON ai_mentor_logs(created_at);

ALTER TABLE ai_mentor_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow service role full access" ON ai_mentor_logs
FOR ALL USING (TRUE) WITH CHECK (TRUE);
```

4. Click **Run** (or press Ctrl+Enter)
5. Verify the table appears in **Tables** sidebar

**Table created!** ✔️

---

## Step 5: Run Development Server (1 min)

```bash
npm run dev
```

You should see:
```
▲ Next.js 15.5.6
- Local:        http://localhost:3000
```

**Server running!** ✔️

---

## Step 6: Test the System (4 min)

### Test 1: Homepage
1. Open http://localhost:3000
2. You should see a professional landing page
3. Click **"Get Started"** button

**Expected**: Navigate to `/roadmap` page ✔️

### Test 2: Form Submission
1. On the roadmap page, fill the form:
   - **Goal**: "AI Engineer"
   - **Skill Level**: "Beginner"  
   - **Duration**: "3 months"
   - **Roadmap Type**: "Learning Roadmap"
2. Click **"Generate Roadmap"**
3. Wait 10-30 seconds (loading spinner shows)

**Expected**: Generated roadmap appears ✔️

### Test 3: Export Features
1. In the roadmap output, click **"Download Markdown"**
   - A file downloads: `roadmap-ai-engineer-TIMESTAMP.md`
2. Click **"Copy to Clipboard"**
   - Success message appears

**Expected**: Download works, copy works ✔️

### Test 4: Database Logging
1. Go to Supabase dashboard
2. Click **ai_mentor_logs** table
3. You should see your generated roadmap record

**Expected**: New row in table with your data ✔️

---

## 🎉 Success!

If all 4 tests pass, you're done! 

Your AI Roadmap Generator is:
- ✅ Running locally
- ✅ Generating roadmaps with AI
- ✅ Logging to database
- ✅ Exporting results

---

## 🚀 Next Steps (Optional)

### Deploy to Production
When ready to go live:

1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy with one click
5. Share your link!

### Customize
Add more goals by editing `app/roadmap/page.tsx`:
```tsx
<option>Data Engineer</option>
<option>DevOps Engineer</option>
```

### Monitor
Check Supabase dashboard regularly to see:
- How many roadmaps were generated
- Popular goals
- User skill levels

---

## ❌ Troubleshooting

### "OPENAI_API_KEY is required"
**Solution**: Check `.env.local` has the key and restart `npm run dev`

### API returns error after generating
**Check**:
1. OpenAI account has credits (check at openai.com)
2. API key is correct (try in OpenAI dashboard)
3. Supabase credentials are correct

### "Cannot find README.md"
**This is OK!** The roadmap still generates fine. It's just missing project context.

### Roadmap doesn't appear after 60 seconds
**Try again**:
1. OpenAI might be slow
2. Check browser console for errors (F12)
3. Check server logs (where npm run dev is running)

---

## 📚 Documentation

If you need more info:
- **Setup Details**: See `INTEGRATION_CHECKLIST.md`
- **API Details**: See `API_REFERENCE.md`
- **Implementation Status**: See `IMPLEMENTATION_STATUS.md`
- **Database Setup**: See `DATABASE_SETUP.sql`

---

## 💡 Key Points to Remember

1. **Environment Variables**: Keep `.env.local` secret (don't share!)
2. **Supabase Table**: Must be created before API calls work
3. **OpenAI Credits**: Check your account balance
4. **Development Server**: Keeps running - leave it open while testing
5. **Errors are OK**: Read them carefully, they usually tell you what's wrong

---

## ✅ Pre-Flight Checklist

Before you start:
- [ ] You have Supabase account
- [ ] You have OpenAI account with credits
- [ ] You're in the `roadmap-app` directory
- [ ] You have Node.js installed (`node --version`)
- [ ] You can edit `.env.local`

---

## 📞 If Something Goes Wrong

1. **Check the error message** - it usually says what's wrong
2. **Check `.env.local`** - verify all 3 keys are there
3. **Check browser console** - F12 → Console tab
4. **Check server logs** - where `npm run dev` is running
5. **Check Supabase** - is the table created? Does it have data?

---

## 🎯 What Each Part Does

| Component | Purpose |
|-----------|---------|
| `app/page.tsx` | Landing page (marketing) |
| `app/roadmap/page.tsx` | Form + roadmap display |
| `/api/roadmap/generate` | Backend - generates roadmap using AI |
| `lib/openai.ts` | Talks to OpenAI API |
| `lib/supabaseServer.ts` | Saves to Supabase database |
| `.env.local` | Your secret keys |
| `ai_mentor_logs` table | Stores all generated roadmaps |

---

## 🎓 How It Works (Simple Explanation)

```
1. User fills form (goal, skill, duration)
   ↓
2. Frontend sends data to backend API
   ↓
3. Backend builds a prompt with the data
   ↓
4. Backend asks OpenAI to generate a roadmap
   ↓
5. OpenAI returns structured markdown roadmap
   ↓
6. Backend saves to Supabase
   ↓
7. Backend sends roadmap back to frontend
   ↓
8. Frontend displays roadmap beautifully
   ↓
9. User can download or copy roadmap
```

---

## 🌟 Tips for Success

1. **Start Simple**: Generate a basic roadmap first (AI Engineer, Beginner, 3 months)
2. **Watch the Output**: The AI usually creates great content
3. **Iterate**: Try different goals to see different roadmaps
4. **Check Database**: Browse Supabase to see what's being stored
5. **Give Feedback**: Note what worked well for customizations later

---

## ⏰ Time Breakdown

| Task | Time | Status |
|------|------|--------|
| Get Supabase key | 3 min | 🔄 Do now |
| Get OpenAI key | 2 min | 🔄 Do now |
| Configure .env.local | 2 min | 🔄 Do now |
| Create database table | 3 min | 🔄 Do now |
| Run dev server | 1 min | 🔄 Do now |
| Test system | 4 min | 🔄 Do now |
| **Total** | **15 min** | ✅ Done |

---

## 🚀 You're Ready!

Everything is set up. Just follow the 6 steps and you'll have a working AI Roadmap Generator in 15 minutes.

Let's go! 🎯

---

**Questions?** Check the other documentation files included in the project.

**Ready to deploy?** See `DEPLOYMENT_CHECKLIST.md` when you're ready for production.

**Last Updated**: November 30, 2025
