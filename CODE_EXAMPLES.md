# Code Examples - AI Roadmap Generator

## Calling the API from Frontend

```typescript
// From app/roadmap/page.tsx
const generateRoadmap = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  const payload: RoadmapInput = {
    goal,
    skill_level: skillLevel,
    duration,
    roadmap_type: roadmapType,
    extra_preferences: extra,
    user_id: userId,
  };

  try {
    const res = await fetch("/api/roadmap/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || "Failed to generate roadmap");
    }

    const data = (await res.json()) as RoadmapOutput;
    setResult(data);
  } catch (err) {
    setError(err instanceof Error ? err.message : "An error occurred");
  } finally {
    setLoading(false);
  }
};
```

## Backend API Structure

```typescript
// app/api/roadmap/generate/route.ts
import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabaseServer";
import { callOpenAI } from "@/lib/openai";
import { RoadmapInput } from "@/types/roadmap";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RoadmapInput;

    // Validate input
    if (!body?.goal || !body?.roadmap_type) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Build prompt and call AI
    const prompt = buildPrompt(body);
    const aiText = await callOpenAI(prompt);

    // Save to database
    const supabase = createServerSupabaseClient();
    await supabase.from("ai_mentor_logs").insert({
      user_id: body.user_id || null,
      query: `${body.goal} - ${body.roadmap_type}`,
      ai_response: aiText,
      context_type: "roadmap",
      metadata: {
        goal: body.goal,
        skill_level: body.skill_level,
        duration: body.duration,
        generated_at: new Date().toISOString(),
      },
    });

    return NextResponse.json({
      ai_response: aiText,
      metadata: { goal: body.goal },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function buildPrompt(body: RoadmapInput): string {
  return `Generate a ${body.duration} ${body.roadmap_type.toLowerCase()} for a ${body.skill_level} aiming to become a ${body.goal}.`;
}
```

## OpenAI Integration

```typescript
// lib/openai.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function callOpenAI(prompt: string): Promise<string> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY is required");

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4-turbo",
    messages: [
      {
        role: "system",
        content: "You are an expert learning mentor.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 2500,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No content in OpenAI response");
  }
  return content;
}
```

## Supabase Integration

```typescript
// lib/supabaseServer.ts
import { createClient } from "@supabase/supabase-js";

export function createServerSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Supabase env variables are required");
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

// Usage in API route
const supabase = createServerSupabaseClient();

// Insert
const { error } = await supabase
  .from("ai_mentor_logs")
  .insert({
    user_id: "user-123",
    query: "AI Engineer - Learning Roadmap",
    ai_response: "# Roadmap...",
    context_type: "roadmap",
    metadata: { goal: "AI Engineer" },
  });

// Select
const { data, error } = await supabase
  .from("ai_mentor_logs")
  .select("*")
  .eq("user_id", "user-123");

// Update
const { error } = await supabase
  .from("ai_mentor_logs")
  .update({ metadata: { updated: true } })
  .eq("id", 1);
```

## Download as Markdown

```typescript
// From page.tsx
function downloadMarkdown() {
  if (!result) return;

  const blob = new Blob([result.ai_response], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `roadmap-${goal.replace(/\s+/g, "-").toLowerCase()}.md`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
```

## Copy to Clipboard

```typescript
function copyToClipboard() {
  if (!result) return;

  navigator.clipboard.writeText(result.ai_response).then(() => {
    alert("Copied to clipboard!");
  }).catch((err) => {
    console.error("Failed to copy:", err);
  });
}
```

## Error Handling Pattern

```typescript
// API error handling
export async function POST(req: Request) {
  try {
    // Do stuff
  } catch (err) {
    console.error("API Error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

// Frontend error handling
try {
  const res = await fetch("/api/roadmap/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Request failed");
  }

  const data = await res.json();
  setResult(data);
} catch (err) {
  setError(err instanceof Error ? err.message : "Unknown error");
}
```

## Type Definitions

```typescript
// types/roadmap.ts
export type RoadmapInput = {
  goal: string;
  skill_level: "Beginner" | "Intermediate" | "Advanced" | string;
  duration: string;
  roadmap_type: string;
  extra_preferences?: string;
  project_hierarchy?: string;
  user_id?: string | null;
};

export type RoadmapOutput = {
  ai_response: string;
  metadata: Record<string, any>;
};

// Extended types
export interface RoadmapMetadata {
  goal: string;
  skill_level: string;
  duration: string;
  roadmap_type: string;
  extra_preferences?: string;
  generated_at: string;
}

export interface StoredRoadmap {
  id: number;
  user_id: string | null;
  query: string;
  ai_response: string;
  context_type: string;
  metadata: RoadmapMetadata;
  created_at: string;
}
```

## React Component Patterns

```typescript
// Form input with validation
<input
  type="text"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  required
  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
/>

// Select dropdown
<select
  value={goal}
  onChange={(e) => setGoal(e.target.value)}
  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
>
  <option>Option 1</option>
  <option>Option 2</option>
</select>

// Loading state
{loading ? (
  <div className="flex justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
) : (
  <button>Generate</button>
)}

// Error display
{error && (
  <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
    {error}
  </div>
)}

// Conditional rendering
{result ? (
  <div>Roadmap content here</div>
) : (
  <div>No content yet</div>
)}
```

## Environment Variables in Next.js

```typescript
// Access in server code (API routes)
const apiKey = process.env.OPENAI_API_KEY;

// Access in client code (must start with NEXT_PUBLIC_)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

// In .env.local
NEXT_PUBLIC_SUPABASE_URL=https://...
OPENAI_API_KEY=sk-...  # Not accessible to client
```

## Fetch with Error Handling

```typescript
async function fetchData(url: string, options = {}) {
  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || `HTTP ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    throw err;
  }
}

// Usage
try {
  const data = await fetchData("/api/roadmap/generate", {
    method: "POST",
    body: JSON.stringify(payload),
  });
} catch (err) {
  console.error("Failed:", err.message);
}
```

## Testing the API with curl

```bash
# Test OpenAI
curl -X POST https://api.openai.com/v1/chat/completions \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-4-turbo",
    "messages": [{"role": "user", "content": "Hello"}]
  }'

# Test Roadmap API
curl -X POST http://localhost:3000/api/roadmap/generate \
  -H "Content-Type: application/json" \
  -d '{
    "goal": "AI Engineer",
    "skill_level": "Beginner",
    "duration": "3 months",
    "roadmap_type": "Learning Roadmap"
  }'
```

## SQL Queries for Supabase

```sql
-- View all roadmaps
SELECT * FROM ai_mentor_logs ORDER BY created_at DESC;

-- Get roadmaps for a user
SELECT * FROM ai_mentor_logs 
WHERE user_id = 'user-123'
ORDER BY created_at DESC;

-- Get roadmaps by type
SELECT * FROM ai_mentor_logs 
WHERE context_type = 'roadmap'
ORDER BY created_at DESC;

-- Count roadmaps generated today
SELECT COUNT(*) FROM ai_mentor_logs 
WHERE DATE(created_at) = CURRENT_DATE;

-- Search roadmaps
SELECT * FROM ai_mentor_logs 
WHERE query ILIKE '%AI Engineer%'
ORDER BY created_at DESC;

-- Delete old roadmaps (>90 days)
DELETE FROM ai_mentor_logs 
WHERE created_at < NOW() - INTERVAL '90 days';
```

## Prompt Engineering Template

```typescript
function buildPrompt(body: RoadmapInput, context: string): string {
  const lines: string[] = [];

  lines.push("You are an expert learning mentor.");
  lines.push("");
  lines.push("=== USER REQUEST ===");
  lines.push(`Goal: ${body.goal}`);
  lines.push(`Skill Level: ${body.skill_level}`);
  lines.push(`Duration: ${body.duration}`);
  lines.push("");

  if (context) {
    lines.push("=== PROJECT CONTEXT ===");
    lines.push(context);
    lines.push("");
  }

  lines.push("=== INSTRUCTIONS ===");
  lines.push("Generate a detailed roadmap with:");
  lines.push("- Clear phases");
  lines.push("- Weekly breakdown");
  lines.push("- Resources and tools");
  lines.push("");
  lines.push("Format as Markdown.");

  return lines.join("\n");
}
```

## Debugging Tips

```typescript
// Log API request/response
console.log("Request:", JSON.stringify(payload, null, 2));
console.log("Response:", JSON.stringify(data, null, 2));

// Check environment variables (server only)
console.log("API Key configured:", !!process.env.OPENAI_API_KEY);

// Monitor performance
const start = Date.now();
const result = await callOpenAI(prompt);
console.log(`Generation took ${Date.now() - start}ms`);

// Validate response
if (!aiText || aiText.trim().length === 0) {
  throw new Error("Empty response from AI");
}
```

---

These examples provide starting points for common tasks. Adapt as needed for your use case.
