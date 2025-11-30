#!/usr/bin/env node

/**
 * Setup Verification Script for AI Roadmap Generator
 * Run: node verify-setup.js
 */

const fs = require('fs');
const path = require('path');

const checks = [];
const errors = [];
const warnings = [];

console.log('\n🔍 AI Roadmap Generator - Setup Verification\n');
console.log('=' .repeat(50));

// Check 1: .env.local exists
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
  checks.push('✅ .env.local file exists');
  
  // Check for required vars (without reading the file directly)
  try {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    
    const hasSupabaseUrl = envContent.includes('SUPABASE_URL');
    const hasSupabaseKey = envContent.includes('SUPABASE_SERVICE_ROLE_KEY');
    const hasOpenaiKey = envContent.includes('OPENAI_API_KEY');
    
    if (hasSupabaseUrl && hasSupabaseKey && hasOpenaiKey) {
      checks.push('✅ All required environment variables are defined');
    } else {
      if (!hasSupabaseUrl) errors.push('Missing SUPABASE_URL in .env.local');
      if (!hasSupabaseKey) errors.push('Missing SUPABASE_SERVICE_ROLE_KEY in .env.local');
      if (!hasOpenaiKey) errors.push('Missing OPENAI_API_KEY in .env.local');
    }
  } catch (e) {
    warnings.push('Could not read .env.local - verify manually that all vars are set');
  }
} else {
  errors.push('.env.local file not found - copy from .env.local.example');
}

// Check 2: Key files exist
const requiredFiles = [
  'app/page.tsx',
  'app/roadmap/page.tsx',
  'app/api/roadmap/generate/route.ts',
  'lib/openai.ts',
  'lib/supabaseServer.ts',
  'types/roadmap.ts',
  'package.json',
  'tsconfig.json',
  'next.config.ts'
];

const missingFiles = [];
requiredFiles.forEach(file => {
  if (fs.existsSync(path.join(__dirname, file))) {
    checks.push(`✅ ${file}`);
  } else {
    missingFiles.push(file);
  }
});

if (missingFiles.length > 0) {
  errors.push(`Missing files: ${missingFiles.join(', ')}`);
}

// Check 3: node_modules exists
if (fs.existsSync(path.join(__dirname, 'node_modules'))) {
  checks.push('✅ node_modules exists (dependencies installed)');
} else {
  warnings.push('node_modules not found - run: npm install');
}

// Check 4: package.json scripts
try {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));
  if (pkg.scripts && pkg.scripts.dev) {
    checks.push('✅ npm run dev script available');
  } else {
    errors.push('npm run dev script not found in package.json');
  }
} catch (e) {
  errors.push('Could not parse package.json');
}

// Summary
console.log('\n📋 CHECKS PASSED:\n');
checks.forEach(check => console.log('  ' + check));

if (warnings.length > 0) {
  console.log('\n⚠️  WARNINGS:\n');
  warnings.forEach(w => console.log('  ⚠️  ' + w));
}

if (errors.length > 0) {
  console.log('\n❌ ERRORS:\n');
  errors.forEach(e => console.log('  ❌ ' + e));
  console.log('\n');
  process.exit(1);
}

console.log('\n' + '=' .repeat(50));
console.log('\n✅ Setup verification complete!\n');
console.log('Next steps:');
console.log('  1. Update .env.local with your API keys');
console.log('  2. Create ai_mentor_logs table in Supabase (see GETTING_STARTED.md)');
console.log('  3. Run: npm run dev');
console.log('  4. Visit: http://localhost:3000/roadmap\n');
