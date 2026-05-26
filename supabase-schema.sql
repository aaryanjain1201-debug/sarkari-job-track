-- Sarkari Govt Job Database Schema (Production Ready)

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Job Categories enum
CREATE TYPE job_category AS ENUM (
  'central', 'state', 'railway', 'banking', 'ssc',
  'police', 'teaching', 'psu', 'other'
);

-- Qualification enum
CREATE TYPE qualification_level AS ENUM (
  '10th', '12th', 'graduate', 'postgraduate', 'any'
);

-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  department TEXT NOT NULL,
  category job_category NOT NULL DEFAULT 'other',
  state TEXT,
  total_vacancies INTEGER NOT NULL DEFAULT 0,
  qualification qualification_level NOT NULL DEFAULT 'any',
  age_min INTEGER NOT NULL DEFAULT 18,
  age_max INTEGER NOT NULL DEFAULT 30,
  pay_scale TEXT DEFAULT '',
  application_fee TEXT DEFAULT '',
  notification_date DATE,
  apply_start_date DATE,
  apply_end_date DATE NOT NULL,
  exam_date DATE,
  result_date DATE,
  admit_card_date DATE,
  official_website TEXT DEFAULT '',
  apply_link TEXT NOT NULL DEFAULT '',
  notification_pdf TEXT,
  description TEXT DEFAULT '',
  eligibility_details TEXT DEFAULT '',
  how_to_apply TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscribers table
CREATE TABLE IF NOT EXISTS subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  categories job_category[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exam calendar table
CREATE TABLE IF NOT EXISTS exam_calendar (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  exam_name TEXT NOT NULL,
  exam_date DATE NOT NULL,
  admit_card_link TEXT,
  result_link TEXT,
  category job_category NOT NULL DEFAULT 'other',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_jobs_category ON jobs(category);
CREATE INDEX IF NOT EXISTS idx_jobs_qualification ON jobs(qualification);
CREATE INDEX IF NOT EXISTS idx_jobs_is_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_apply_end_date ON jobs(apply_end_date);
CREATE INDEX IF NOT EXISTS idx_jobs_slug ON jobs(slug);
CREATE INDEX IF NOT EXISTS idx_jobs_state ON jobs(state);
CREATE INDEX IF NOT EXISTS idx_exam_calendar_date ON exam_calendar(exam_date);
CREATE INDEX IF NOT EXISTS idx_subscribers_email ON subscribers(email);

-- Auto-update updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_jobs_updated_at
  BEFORE UPDATE ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_calendar ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active jobs"
  ON jobs FOR SELECT USING (is_active = true);

CREATE POLICY "Admin can manage jobs"
  ON jobs FOR ALL USING (true);

CREATE POLICY "Anyone can subscribe"
  ON subscribers FOR INSERT WITH CHECK (true);

-- =====================================================
-- SEED DATA (2026 — Realistic Upcoming Exams)
-- Data auto-expires via scraper after apply_end_date+2 days
-- =====================================================

INSERT INTO jobs (title, slug, department, category, total_vacancies, qualification, age_min, age_max, pay_scale, application_fee, notification_date, apply_start_date, apply_end_date, exam_date, result_date, official_website, apply_link, description, eligibility_details, how_to_apply, is_active, is_featured) VALUES
('SSC CGL 2026', 'ssc-cgl-2026', 'Staff Selection Commission', 'ssc', 18500, 'graduate', 18, 32, '₹35,400 - ₹1,12,400', '₹100 (General), ₹0 (SC/ST/Women)', '2026-05-15', '2026-05-20', '2026-06-19', '2026-08-15', '2026-11-15', 'https://ssc.nic.in', 'https://ssc.nic.in', 'Staff Selection Commission CGL 2026 — Group B & C posts.', 'Bachelor''s degree. Age 18-32 years.', '1. Visit ssc.nic.in\n2. Apply for CGL 2026\n3. Fill form\n4. Upload docs\n5. Pay fee\n6. Submit', true, true),

('IBPS PO 2026', 'ibps-po-2026', 'Institute of Banking Personnel Selection', 'banking', 5200, 'graduate', 20, 30, '₹36,000 - ₹63,840', '₹850 (General), ₹175 (SC/ST/PWD)', '2026-06-01', '2026-06-05', '2026-07-05', '2026-09-10', '2026-12-01', 'https://ibps.in', 'https://ibps.in', 'IBPS PO recruitment 2026.', 'Graduate. Age 20-30 years.', '1. Visit ibps.in\n2. Register for CRP PO\n3. Fill form\n4. Upload docs\n5. Pay fee\n6. Submit', true, true),

('Railway NTPC 2026', 'railway-ntpc-2026', 'Indian Railways', 'railway', 38000, '12th', 18, 33, '₹19,900 - ₹63,200', '₹500 (General), ₹250 (SC/ST/PWD)', '2026-05-10', '2026-05-15', '2026-06-14', '2026-08-20', '2026-11-20', 'https://indianrailways.gov.in', 'https://indianrailways.gov.in', 'Railway RRB NTPC 2026 recruitment.', '12th pass. Age 18-33.', '1. Visit Indian Railways site\n2. Find NTPC link\n3. Register\n4. Fill form\n5. Pay fee\n6. Submit', true, true),

('UPSC Civil Services 2026', 'upsc-civil-services-2026', 'Union Public Service Commission', 'central', 1150, 'graduate', 21, 32, '₹56,100 - ₹2,50,000', '₹100 (General), ₹0 (SC/ST/Women)', '2026-05-14', '2026-05-14', '2026-06-14', '2026-09-15', '2026-12-30', 'https://upsc.gov.in', 'https://upsc.gov.in', 'UPSC CSE 2026 for IAS, IPS, IFS.', 'Graduate. Age 21-32.', '1. Visit upsconline.nic.in\n2. Register for CSE 2026\n3. Fill form\n4. Upload docs\n5. Pay fee\n6. Print', true, true),

('SBI Clerk 2026', 'sbi-clerk-2026', 'State Bank of India', 'banking', 9500, '12th', 20, 28, '₹26,000 - ₹47,420', '₹750 (General), ₹0 (SC/ST/PWD)', '2026-07-01', '2026-07-05', '2026-07-25', '2026-09-25', '2026-11-10', 'https://sbi.co.in', 'https://sbi.co.in/careers', 'SBI Junior Associate recruitment 2026.', '12th pass. Age 20-28.', '1. Visit sbi.co.in/careers\n2. Click Clerk recruitment\n3. Register\n4. Fill form\n5. Pay fee\n6. Submit', true, false),

('UP Police Constable 2026', 'up-police-constable-2026', 'Uttar Pradesh Police', 'police', 55000, '12th', 18, 22, '₹21,700 - ₹69,100', '₹400 (General), ₹200 (SC/ST)', '2026-05-20', '2026-05-25', '2026-06-25', '2026-08-10', NULL, 'https://uppbpb.gov.in', 'https://uppbpb.gov.in', 'UP Police Constable 2026.', '12th pass. Age 18-22.', '1. Visit uppbpb.gov.in\n2. Click Constable\n3. Register\n4. Fill form\n5. Pay fee\n6. Submit', true, true),

('RPSC RAS 2026', 'rpsc-ras-2026', 'Rajasthan Public Service Commission', 'state', 1400, 'graduate', 21, 40, '₹35,400 - ₹1,12,400', '₹600 (General), ₹400 (OBC), ₹0 (SC/ST)', '2026-06-15', '2026-06-20', '2026-07-15', '2026-09-20', '2026-12-15', 'https://rpsc.rajasthan.gov.in', 'https://rpsc.rajasthan.gov.in', 'RPSC RAS 2026.', 'Bachelor''s. Age 21-40.', '1. Visit rpsc.rajasthan.gov.in\n2. Click RAS\n3. Fill form\n4. Upload\n5. Pay fee\n6. Submit', true, false),

('NDA 2026', 'nda-2026', 'Ministry of Defence', 'central', 450, '12th', 16, 19, '₹56,100 - ₹2,50,000', '₹100 (All)', '2026-05-01', '2026-05-05', '2026-06-05', '2026-08-20', '2026-10-15', 'https://upsc.gov.in', 'https://upsc.gov.in', 'NDA 2026 examination.', '12th pass. Age 16.5-19.5.', '1. Visit upsconline.nic.in\n2. Register for NDA\n3. Fill form\n4. Upload\n5. Pay fee\n6. Submit', true, false),

('CISF Constable 2026', 'cisf-constable-2026', 'Central Industrial Security Force', 'police', 18000, '10th', 18, 23, '₹21,700 - ₹69,100', '₹100 (General), ₹0 (SC/ST)', '2026-06-10', '2026-06-15', '2026-07-15', '2026-09-15', '2026-12-01', 'https://cisf.gov.in', 'https://cisf.gov.in', 'CISF Constable GD 2026.', '10th pass. Age 18-23.', '1. Visit cisfrect.in\n2. Click Constable GD\n3. Register\n4. Fill form\n5. Pay fee\n6. Submit', true, false),

('Indian Army Agniveer 2026', 'indian-army-agniveer-2026', 'Indian Army', 'police', 45000, '10th', 17, 21, '₹30,000 - ₹40,000/month', '₹0 (Free)', '2026-05-10', '2026-05-15', '2026-06-15', '2026-08-01', NULL, 'https://agniveerarmy.cdac.in', 'https://agniveerarmy.cdac.in', 'Indian Army Agniveer 2026.', '10th/12th. Age 17.5-21.', '1. Visit agniveerarmy.cdac.in\n2. Register with Aadhaar\n3. Fill form\n4. Choose trade\n5. Submit', true, true);
