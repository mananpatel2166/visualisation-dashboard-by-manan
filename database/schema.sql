-- Supabase Database Schema for Insights Dashboard
-- Execute this in your Supabase SQL Editor

-- Create the main table for insights data
CREATE TABLE IF NOT EXISTS insights_data (
    id SERIAL PRIMARY KEY,
    end_year INTEGER,
    intensity INTEGER,
    sector TEXT,
    topic TEXT,
    insight TEXT,
    url TEXT,
    region TEXT,
    start_year INTEGER,
    impact TEXT,
    added TIMESTAMP,
    published TIMESTAMP,
    country TEXT,
    relevance INTEGER,
    pestle TEXT,
    source TEXT,
    title TEXT,
    likelihood INTEGER,
    city TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for optimized filtering and querying
CREATE INDEX IF NOT EXISTS idx_end_year ON insights_data(end_year);
CREATE INDEX IF NOT EXISTS idx_start_year ON insights_data(start_year);
CREATE INDEX IF NOT EXISTS idx_topic ON insights_data(topic);
CREATE INDEX IF NOT EXISTS idx_sector ON insights_data(sector);
CREATE INDEX IF NOT EXISTS idx_region ON insights_data(region);
CREATE INDEX IF NOT EXISTS idx_country ON insights_data(country);
CREATE INDEX IF NOT EXISTS idx_pestle ON insights_data(pestle);
CREATE INDEX IF NOT EXISTS idx_source ON insights_data(source);
CREATE INDEX IF NOT EXISTS idx_city ON insights_data(city);
CREATE INDEX IF NOT EXISTS idx_intensity ON insights_data(intensity);
CREATE INDEX IF NOT EXISTS idx_likelihood ON insights_data(likelihood);
CREATE INDEX IF NOT EXISTS idx_relevance ON insights_data(relevance);

-- Create a composite index for common filter combinations
CREATE INDEX IF NOT EXISTS idx_sector_region ON insights_data(sector, region);
CREATE INDEX IF NOT EXISTS idx_topic_country ON insights_data(topic, country);

-- Enable Row Level Security (RLS)
ALTER TABLE insights_data ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow public read access
-- Modify this based on your security requirements
CREATE POLICY "Allow public read access" 
    ON insights_data 
    FOR SELECT 
    USING (true);

-- Optional: Create a policy for authenticated insert (if needed later)
-- CREATE POLICY "Allow authenticated insert" 
--     ON insights_data 
--     FOR INSERT 
--     WITH CHECK (auth.role() = 'authenticated');

-- Create a view for analytics (optional but useful)
CREATE OR REPLACE VIEW insights_summary AS
SELECT 
    COUNT(*) as total_records,
    COUNT(DISTINCT sector) as total_sectors,
    COUNT(DISTINCT topic) as total_topics,
    COUNT(DISTINCT country) as total_countries,
    COUNT(DISTINCT region) as total_regions,
    AVG(intensity) as avg_intensity,
    AVG(likelihood) as avg_likelihood,
    AVG(relevance) as avg_relevance,
    MIN(start_year) as earliest_year,
    MAX(end_year) as latest_year
FROM insights_data;

-- Grant access to the view
GRANT SELECT ON insights_summary TO anon, authenticated;
