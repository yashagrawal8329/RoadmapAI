-- AI Roadmap Generator - Database Setup
-- Run this SQL in your Supabase SQL Editor

-- ============================================================
-- Table: ai_mentor_logs
-- Purpose: Store roadmap generation requests and results
-- ============================================================

-- Drop existing table if needed (UNCOMMENT ONLY IF RESETTING)
-- DROP TABLE IF EXISTS ai_mentor_logs CASCADE;

-- Create the main table
CREATE TABLE IF NOT EXISTS ai_mentor_logs (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- User Reference
  user_id UUID,
  
  -- Content
  query TEXT NOT NULL,                    -- User goal + roadmap type
  ai_response TEXT NOT NULL,              -- Full generated roadmap
  context_type TEXT DEFAULT 'default',    -- Type of content (set to 'roadmap')
  metadata JSONB,                         -- Skill level, duration, preferences, timestamp
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- Indexes for Performance
-- ============================================================

-- Index for filtering by user
CREATE INDEX IF NOT EXISTS idx_mentor_logs_user_id 
  ON ai_mentor_logs(user_id);

-- Index for time-based queries
CREATE INDEX IF NOT EXISTS idx_mentor_logs_created_at 
  ON ai_mentor_logs(created_at DESC);

-- Index for context type filtering
CREATE INDEX IF NOT EXISTS idx_mentor_logs_context_type 
  ON ai_mentor_logs(context_type);

-- ============================================================
-- Row Level Security (RLS) - Recommended for Production
-- ============================================================

-- Enable RLS
ALTER TABLE ai_mentor_logs ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow service role full access (for API)
CREATE POLICY "Allow service role full access" 
  ON ai_mentor_logs
  FOR ALL
  USING (TRUE)
  WITH CHECK (TRUE);

-- Policy 2: Allow users to see their own records (optional)
-- Uncomment this after you add authentication to your app
-- CREATE POLICY "Users can view their own records"
--   ON ai_mentor_logs
--   FOR SELECT
--   USING (auth.uid() = user_id);

-- ============================================================
-- Triggers for Auto-Update Timestamps
-- ============================================================

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
DROP TRIGGER IF EXISTS update_ai_mentor_logs_updated_at ON ai_mentor_logs;
CREATE TRIGGER update_ai_mentor_logs_updated_at
  BEFORE UPDATE ON ai_mentor_logs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- Views (Optional - for analytics)
-- ============================================================

-- View: Roadmap Generation Statistics
CREATE OR REPLACE VIEW roadmap_stats AS
SELECT 
  COALESCE(metadata->>'goal', 'Unknown') as goal,
  COALESCE(metadata->>'roadmap_type', 'Unknown') as roadmap_type,
  COUNT(*) as total_generated,
  COUNT(DISTINCT user_id) as unique_users,
  MAX(created_at) as last_generated,
  MIN(created_at) as first_generated
FROM ai_mentor_logs
WHERE context_type = 'roadmap'
GROUP BY 
  metadata->>'goal',
  metadata->>'roadmap_type'
ORDER BY total_generated DESC;

-- View: Recent Roadmap Generations
CREATE OR REPLACE VIEW recent_roadmaps AS
SELECT 
  id,
  user_id,
  query,
  metadata->>'goal' as goal,
  metadata->>'skill_level' as skill_level,
  metadata->>'duration' as duration,
  metadata->>'roadmap_type' as roadmap_type,
  created_at,
  LENGTH(ai_response) as response_length
FROM ai_mentor_logs
WHERE context_type = 'roadmap'
ORDER BY created_at DESC
LIMIT 100;

-- ============================================================
-- Example Queries for Monitoring
-- ============================================================

-- Get all roadmaps generated today
-- SELECT * FROM ai_mentor_logs 
-- WHERE context_type = 'roadmap' 
-- AND DATE(created_at) = CURRENT_DATE
-- ORDER BY created_at DESC;

-- Get statistics on popular goals
-- SELECT metadata->>'goal' as goal, COUNT(*) as count
-- FROM ai_mentor_logs
-- WHERE context_type = 'roadmap'
-- GROUP BY metadata->>'goal'
-- ORDER BY count DESC;

-- Get per-user statistics
-- SELECT user_id, COUNT(*) as roadmap_count, MAX(created_at) as last_generated
-- FROM ai_mentor_logs
-- WHERE context_type = 'roadmap' AND user_id IS NOT NULL
-- GROUP BY user_id
-- ORDER BY roadmap_count DESC;

-- Get average response times (approximate)
-- SELECT 
--   metadata->>'goal' as goal,
--   AVG(LENGTH(ai_response)) as avg_response_length,
--   MIN(LENGTH(ai_response)) as min_response_length,
--   MAX(LENGTH(ai_response)) as max_response_length
-- FROM ai_mentor_logs
-- WHERE context_type = 'roadmap'
-- GROUP BY metadata->>'goal';

-- ============================================================
-- Sample Data (Optional - for testing)
-- ============================================================

-- Insert sample roadmap (uncomment to use)
/*
INSERT INTO ai_mentor_logs (
  user_id,
  query,
  ai_response,
  context_type,
  metadata
) VALUES (
  NULL,
  'AI Engineer - Learning Roadmap',
  '# AI Engineer Learning Roadmap\n\n## Overview\nThis 3-month roadmap guides beginners...',
  'roadmap',
  jsonb_build_object(
    'goal', 'AI Engineer',
    'skill_level', 'Beginner',
    'duration', '3 months',
    'roadmap_type', 'Learning Roadmap',
    'extra_preferences', NULL,
    'generated_at', NOW()::text
  )
);
*/

-- ============================================================
-- Verification Queries
-- ============================================================

-- Verify table was created
-- SELECT * FROM information_schema.tables 
-- WHERE table_name = 'ai_mentor_logs';

-- Verify indexes
-- SELECT * FROM information_schema.statistics 
-- WHERE table_name = 'ai_mentor_logs';

-- Verify RLS is enabled
-- SELECT tablename, rowsecurity FROM pg_tables 
-- WHERE tablename = 'ai_mentor_logs';

-- ============================================================
-- Cleanup (if needed)
-- ============================================================

-- Drop everything (use with caution!)
-- DROP VIEW IF EXISTS recent_roadmaps CASCADE;
-- DROP VIEW IF EXISTS roadmap_stats CASCADE;
-- DROP TRIGGER IF EXISTS update_ai_mentor_logs_updated_at ON ai_mentor_logs;
-- DROP FUNCTION IF EXISTS update_updated_at_column();
-- DROP TABLE IF EXISTS ai_mentor_logs CASCADE;

-- ============================================================
-- Notes
-- ============================================================
-- 1. Run the CREATE TABLE and INDEX statements first
-- 2. Run the RLS statements if you want security policies
-- 3. Views are optional but useful for analytics
-- 4. The metadata column stores JSON with these fields:
--    - goal: Career goal (AI Engineer, ML Developer, etc.)
--    - skill_level: User's skill level
--    - duration: Learning timeline
--    - roadmap_type: Type of roadmap generated
--    - extra_preferences: Optional user preferences
--    - generated_at: ISO timestamp
-- 5. For production, enable RLS and create appropriate policies
-- 6. Indexes improve query performance significantly
-- ============================================================
