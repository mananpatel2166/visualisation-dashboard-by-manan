# Supabase Database Setup Guide

Follow these steps to set up your Supabase database for the Dashboard project.

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click **"New Project"**
4. Fill in the details:
   - **Name**: `insights-dashboard` (or your preferred name)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Select the closest to your location
5. Click **"Create new project"** and wait for it to initialize (~2 minutes)

## Step 2: Create Database Schema

1. In your Supabase project, go to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Copy the entire content from `schema.sql` file
4. Paste it into the SQL editor
5. Click **"Run"** button
6. You should see a success message

This will create:
- ✅ `insights_data` table with all required columns
- ✅ Indexes for optimized querying
- ✅ Row Level Security policies
- ✅ Analytics view

## Step 3: Get API Credentials

1. Go to **Project Settings** > **API** (left sidebar)
2. Copy the following values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **API Key** > **anon/public** key

## Step 4: Set Up Environment Variables

1. In the `database` folder, copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` file and add your credentials:
   ```
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_KEY=your-anon-public-key-here
   ```

## Step 5: Import JSON Data

1. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the import script:
   ```bash
   python import_data.py
   ```

3. Confirm when prompted
4. Wait for the import to complete (this may take a few minutes)

## Step 6: Verify Data Import

1. Go to **Table Editor** in Supabase
2. Select `insights_data` table
3. You should see all imported records
4. Check the total count matches the JSON file

## Troubleshooting

### Import fails with authentication error
- Double-check your SUPABASE_URL and SUPABASE_KEY in `.env`
- Make sure you're using the **anon/public** key, not the service key

### Import is slow
- The script imports in batches of 100 records
- For 19,000+ records, expect 5-10 minutes
- You can adjust `batch_size` in `import_data.py` if needed

### Some records fail to import
- Check the error messages for specific issues
- The script will try to import failed records individually
- Empty or invalid values are handled gracefully

## Next Steps

Once your database is set up and data is imported, you're ready to:
1. Build the Django backend
2. Create API endpoints to query this data
3. Build the Next.js frontend

---

**Need Help?** Check the Supabase documentation: https://supabase.com/docs
