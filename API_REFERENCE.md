# API Reference - AI Roadmap Generator

## Endpoint: POST /api/roadmap/generate

### Purpose
Generate a personalized AI-powered learning roadmap based on user input.

### URL
```
POST /api/roadmap/generate
```

### Authentication
None required (public endpoint). In production, consider adding authentication.

---

## Request Format

### Headers
```
Content-Type: application/json
```

### Request Body

```typescript
{
  goal: string;                          // Required. Career goal or learning objective
  skill_level: "Beginner" | "Intermediate" | "Advanced" | string;  // Required
  duration: string;                      // Required. Timeline (e.g., "3 months")
  roadmap_type: string;                  // Required. Type of roadmap
  extra_preferences?: string;            // Optional. Additional requirements
  project_hierarchy?: string;            // Optional. Project context
  user_id?: string | null;              // Optional. User identifier
}
```

### Request Example 1: Basic Learning Roadmap

```json
{
  "goal": "AI Engineer",
  "skill_level": "Beginner",
  "duration": "3 months",
  "roadmap_type": "Learning Roadmap"
}
```

### Request Example 2: With Extra Preferences

```json
{
  "goal": "Full-Stack Developer",
  "skill_level": "Intermediate",
  "duration": "6 months",
  "roadmap_type": "Career Roadmap",
  "extra_preferences": "Focus on React and Node.js, include DevOps basics",
  "user_id": "user-123"
}
```

### Request Example 3: Project Onboarding

```json
{
  "goal": "Project Onboarding",
  "skill_level": "Advanced",
  "duration": "1 month",
  "roadmap_type": "Project-based Roadmap",
  "project_hierarchy": "Feature: Authentication\n- User login\n- OAuth2 integration\n- JWT tokens",
  "user_id": "user-456"
}
```

---

## Response Format

### Success Response (200 OK)

```typescript
{
  ai_response: string;                // Full generated roadmap in markdown
  metadata: {
    goal: string;                     // Echo of user goal
    skill_level: string;              // Echo of skill level
    duration: string;                 // Echo of duration
    roadmap_type: string;             // Echo of roadmap type
    extra_preferences: string | null; // Echo of preferences
    generated_at: string;             // ISO timestamp
  }
}
```

### Success Response Example

```json
{
  "ai_response": "# AI Engineer Learning Roadmap\n\n## Overview\nThis 3-month roadmap is designed for beginners...\n\n## Phase 1: Foundational Concepts (Weeks 1-4)\n...",
  "metadata": {
    "goal": "AI Engineer",
    "skill_level": "Beginner",
    "duration": "3 months",
    "roadmap_type": "Learning Roadmap",
    "extra_preferences": null,
    "generated_at": "2025-11-30T17:30:45.123Z"
  }
}
```

---

## Error Responses

### 400 Bad Request - Missing Fields

**Trigger**: Missing required field

```json
{
  "error": "Missing required fields: goal, skill_level, duration, roadmap_type"
}
```

**Fields Required**:
- `goal` - What do they want to learn/achieve?
- `skill_level` - What's their current level?
- `duration` - How long do they have?
- `roadmap_type` - What type of roadmap?

### 400 Bad Request - Invalid Input

**Trigger**: Empty or invalid JSON

```json
{
  "error": "Invalid request body"
}
```

### 500 Internal Server Error - AI Failure

**Trigger**: OpenAI API error

```json
{
  "error": "OpenAI API error: Rate limit exceeded"
}
```

**Possible Messages**:
- `"OpenAI rate limit exceeded. Please try again later."`
- `"Invalid OpenAI API key"`
- `"Failed to generate roadmap content"`
- `"OpenAI API error: [specific error]"`

### 500 Internal Server Error - Server Error

**Trigger**: Unexpected server issue

```json
{
  "error": "Internal server error"
}
```

---

## Data Stored in Database

When a roadmap is successfully generated, it's saved to Supabase:

### Table: ai_mentor_logs

| Column | Type | Value |
|--------|------|-------|
| `id` | UUID | Auto-generated |
| `user_id` | UUID | From request (can be null) |
| `query` | TEXT | `"{goal} - {roadmap_type}"` |
| `ai_response` | TEXT | Full generated roadmap |
| `context_type` | TEXT | Always `"roadmap"` |
| `metadata` | JSONB | Complete input parameters + timestamp |
| `created_at` | TIMESTAMP | Auto-generated |

### Example Database Record

```sql
INSERT INTO ai_mentor_logs (
  user_id,
  query,
  ai_response,
  context_type,
  metadata
) VALUES (
  'user-123',
  'AI Engineer - Learning Roadmap',
  '# AI Engineer Learning Roadmap\n\n## Overview\n...',
  'roadmap',
  '{
    "goal": "AI Engineer",
    "skill_level": "Beginner",
    "duration": "3 months",
    "roadmap_type": "Learning Roadmap",
    "extra_preferences": null,
    "generated_at": "2025-11-30T17:30:45.123Z"
  }'
);
```

---

## Roadmap Content Structure

The AI generates roadmaps with this structure:

```markdown
# [Goal] Learning Roadmap

## Overview
- Brief summary of the learning journey
- Key milestones for this duration

## Phase 1: Foundational Phase (Weeks 1-X)
- Topics and concepts to learn
- Learning outcomes
- Recommended resources

## Phase 2: Intermediate Phase (Weeks X-Y)
- Building on foundations
- Practical applications
- Projects to complete

## Phase 3: Advanced Phase (Weeks Y-End)
- Advanced concepts
- Real-world applications
- Specialization directions

## Weekly Breakdown
- Week 1-2: Topic
  - Time allocation
  - Learning resources
  - Tasks

## Practical Tasks
- Mini-projects
- Hands-on exercises
- Integration with platform features

## Assessment Checkpoints
- Milestones to validate progress
- Self-assessment criteria

## Resources & Tools
- Recommended platforms
- Books and courses
- Documentation links
- Community opportunities
```

---

## Supported Values

### Goals
```
- AI Engineer
- ML Developer
- Placement Prep
- Project Onboarding
- Frontend Developer
- Backend Developer
- Full-Stack Developer
```

### Skill Levels
```
- Beginner
- Intermediate
- Advanced
```

### Durations
```
- 1 month
- 3 months
- 6 months
- 1 year
```

### Roadmap Types
```
- Learning Roadmap
- Career Roadmap
- Project-based Roadmap
- Custom Roadmap
```

---

## Response Times

Expected response times (varies by OpenAI load):

| Scenario | Time |
|----------|------|
| Fast | 10-15 seconds |
| Normal | 15-30 seconds |
| Slow | 30-60 seconds |
| Timeout | >60 seconds |

**Note**: If timeout exceeds 60 seconds, the API will return a 500 error.

---

## Rate Limiting

Currently no rate limiting on the API endpoint.

In production, consider adding:
- Per-user limits (e.g., 5 roadmaps/hour)
- IP-based limits
- Authentication with token-based limits

---

## CORS Policy

The API is accessible from:
- Same origin: ✅ Yes
- Different origins: ⚠️ Check next.config.ts

If you need cross-origin access, verify CORS configuration.

---

## Testing the API

### Using cURL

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

### Using JavaScript/Fetch

```javascript
const response = await fetch('/api/roadmap/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    goal: 'AI Engineer',
    skill_level: 'Beginner',
    duration: '3 months',
    roadmap_type: 'Learning Roadmap'
  })
});

const data = await response.json();
if (!response.ok) {
  console.error('Error:', data.error);
} else {
  console.log('Roadmap:', data.ai_response);
  console.log('Metadata:', data.metadata);
}
```

### Using Python/Requests

```python
import requests
import json

response = requests.post(
  'http://localhost:3000/api/roadmap/generate',
  headers={'Content-Type': 'application/json'},
  json={
    'goal': 'AI Engineer',
    'skill_level': 'Beginner',
    'duration': '3 months',
    'roadmap_type': 'Learning Roadmap'
  }
)

if response.status_code == 200:
  data = response.json()
  print(data['ai_response'])
else:
  print(f"Error: {response.json()['error']}")
```

---

## Implementation in Frontend

The frontend (`app/roadmap/page.tsx`) calls this API like:

```typescript
async function generateRoadmap(e: React.FormEvent) {
  e.preventDefault();
  setLoading(true);
  setError("");

  const payload: RoadmapInput = {
    goal,
    skill_level: skillLevel,
    duration,
    roadmap_type: roadmapType,
    extra_preferences: extra,
    project_hierarchy: projectHierarchy,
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
}
```

---

## Debugging

### Check API Logs
```bash
# Terminal where npm run dev is running
# Look for:
# - "API Error: ..."
# - "Supabase insert warning: ..."
```

### Check Network
```javascript
// In browser console
// Open DevTools → Network tab
// Find the /api/roadmap/generate request
// Click it → Response tab
```

### Check Supabase
```sql
-- Query the recent logs
SELECT * FROM ai_mentor_logs 
ORDER BY created_at DESC 
LIMIT 10;
```

---

## Monitoring

### Success Metrics
- ✅ Response time < 30 seconds
- ✅ Error rate < 1%
- ✅ All records saved to database
- ✅ User satisfaction with content

### Error Metrics
- 400 errors: Validation issues (client-side)
- 500 errors: Server or API issues
- Timeout: OpenAI overload or network issue

### Database Monitoring
```sql
-- Count roadmaps by goal
SELECT goal, COUNT(*) FROM ai_mentor_logs
GROUP BY metadata->>'goal';

-- Average generation time
SELECT AVG(EXTRACT(EPOCH FROM (created_at - created_at))) FROM ai_mentor_logs;
```

---

## Future Enhancements

- [ ] Add authentication (prevent abuse)
- [ ] Add rate limiting per user
- [ ] Cache frequently requested roadmaps
- [ ] Add webhooks for integrations
- [ ] Return PDF instead of markdown
- [ ] Support multiple AI providers (Gemini, Claude)
- [ ] Add roadmap versioning
- [ ] Add user progress tracking

---

**Last Updated**: November 30, 2025
**Status**: Production Ready
