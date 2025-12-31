#!/usr/bin/env node

import { unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Database file path (relative to project root)
const DB_PATH = join(__dirname, '..', 'library.db');

async function cleanup() {
  console.log('🧹 Starting cleanup...\n');

  try {
    // Check if database file exists
    if (existsSync(DB_PATH)) {
      await unlink(DB_PATH);
      console.log('✅ Removed: library.db');
    } else {
      console.log('ℹ️  No database file found (library.db)');
    }

    // Check for common SQLite related files
    const relatedFiles = [
      join(__dirname, '..', 'library.db-shm'),
      join(__dirname, '..', 'library.db-wal'),
    ];

    for (const file of relatedFiles) {
      if (existsSync(file)) {
        await unlink(file);
        console.log(`✅ Removed: ${file.split('/').pop()}`);
      }
    }

    console.log('\n✨ Cleanup complete! The database will be recreated on next start.\n');
  } catch (error) {
    console.error('❌ Error during cleanup:', error.message);
    process.exit(1);
  }
}

cleanup();
