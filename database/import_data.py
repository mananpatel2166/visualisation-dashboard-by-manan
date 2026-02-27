#!/usr/bin/env python3
"""
Script to import JSON data into Supabase database
Usage: python import_data.py
"""

import json
import os
from datetime import datetime
from supabase import create_client, Client
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Supabase credentials - Get these from your Supabase project settings
SUPABASE_URL = os.getenv("SUPABASE_URL")  # e.g., "https://xxx.supabase.co"
SUPABASE_KEY = os.getenv("SUPABASE_KEY")  # Your anon/public key

# Initialize Supabase client
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def parse_date(date_str):
    """Parse date string to ISO format string"""
    if not date_str or date_str == "":
        return None
    
    try:
        # Handle format: "January, 20 2017 03:51:25"
        dt = datetime.strptime(date_str, "%B, %d %Y %H:%M:%S")
        return dt.isoformat()
    except ValueError:
        try:
            # Handle format: "January, 09 2017 00:00:00"
            dt = datetime.strptime(date_str, "%B, %d %Y %H:%M:%S")
            return dt.isoformat()
        except ValueError:
            return None

def clean_year(year_value):
    """Clean and validate year values"""
    if year_value == "" or year_value is None:
        return None
    try:
        year = int(year_value)
        # Filter out unrealistic years
        if year < 1900 or year > 2200:
            return None
        return year
    except (ValueError, TypeError):
        return None

def clean_numeric(value):
    """Clean numeric values"""
    if value == "" or value is None:
        return None
    try:
        return int(value)
    except (ValueError, TypeError):
        return None

def clean_text(value):
    """Clean text values"""
    if value == "" or value is None:
        return None
    return str(value).strip()

def transform_record(record):
    """Transform JSON record to match database schema"""
    return {
        "end_year": clean_year(record.get("end_year")),
        "intensity": clean_numeric(record.get("intensity")),
        "sector": clean_text(record.get("sector")),
        "topic": clean_text(record.get("topic")),
        "insight": clean_text(record.get("insight")),
        "url": clean_text(record.get("url")),
        "region": clean_text(record.get("region")),
        "start_year": clean_year(record.get("start_year")),
        "impact": clean_text(record.get("impact")),
        "added": parse_date(record.get("added")),
        "published": parse_date(record.get("published")),
        "country": clean_text(record.get("country")),
        "relevance": clean_numeric(record.get("relevance")),
        "pestle": clean_text(record.get("pestle")),
        "source": clean_text(record.get("source")),
        "title": clean_text(record.get("title")),
        "likelihood": clean_numeric(record.get("likelihood")),
        "city": clean_text(record.get("city"))
    }

def import_data_in_batches(data, batch_size=100):
    """Import data in batches to avoid timeout"""
    total_records = len(data)
    successful = 0
    failed = 0
    
    print(f"Starting import of {total_records} records...")
    
    for i in range(0, total_records, batch_size):
        batch = data[i:i + batch_size]
        transformed_batch = [transform_record(record) for record in batch]
        
        try:
            response = supabase.table("insights_data").insert(transformed_batch).execute()
            successful += len(batch)
            print(f"✓ Imported batch {i//batch_size + 1}: {successful}/{total_records} records")
        except Exception as e:
            failed += len(batch)
            print(f"✗ Error importing batch {i//batch_size + 1}: {str(e)}")
            # Optionally, try to insert records one by one if batch fails
            for record in transformed_batch:
                try:
                    supabase.table("insights_data").insert(record).execute()
                    successful += 1
                    failed -= 1
                except Exception as e:
                    print(f"  ✗ Failed to import individual record: {str(e)}")
    
    print(f"\n{'='*50}")
    print(f"Import complete!")
    print(f"Successful: {successful}")
    print(f"Failed: {failed}")
    print(f"{'='*50}")

def main():
    # Check if credentials are set
    if not SUPABASE_URL or not SUPABASE_KEY:
        print("ERROR: Please set SUPABASE_URL and SUPABASE_KEY in .env file")
        return
    
    # Load JSON data
    json_file_path = "../jsondata.json"
    
    if not os.path.exists(json_file_path):
        print(f"ERROR: JSON file not found at {json_file_path}")
        return
    
    print(f"Loading data from {json_file_path}...")
    
    with open(json_file_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    print(f"Loaded {len(data)} records from JSON file")
    
    # Ask for confirmation
    response = input(f"\nProceed with importing {len(data)} records to Supabase? (yes/no): ")
    
    if response.lower() in ['yes', 'y']:
        import_data_in_batches(data, batch_size=100)
    else:
        print("Import cancelled.")

if __name__ == "__main__":
    main()
