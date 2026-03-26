INSERT INTO users (
  id,
  full_name,
  email,
  password_hash,
  role,
  headline,
  bio,
  location,
  website,
  company_name,
  company_size,
  skills
) VALUES
  (
    1,
    'Aarav Malhotra',
    'employer@careerbridge.demo',
    '6361726565726272696467652d64656d6f2d73616c742d303031:ed1b62b29ebd0f0b7ca7f456932e754396810306c6265d801dba9e2b110f1af6',
    'employer',
    'Hiring for product, design, and engineering teams',
    'Talent lead at Northstar Labs, scaling remote-first teams across India and global markets.',
    'Bengaluru, India',
    'https://northstarlabs.example',
    'Northstar Labs',
    '51-200',
    ARRAY[]::TEXT[]
  ),
  (
    2,
    'Nisha Kapoor',
    'candidate@careerbridge.demo',
    '6361726565726272696467652d64656d6f2d73616c742d303031:ed1b62b29ebd0f0b7ca7f456932e754396810306c6265d801dba9e2b110f1af6',
    'candidate',
    'Frontend engineer focused on accessible product experiences',
    'React developer with 4 years of experience building SaaS dashboards and customer-facing interfaces.',
    'Pune, India',
    'https://portfolio.example',
    NULL,
    NULL,
    ARRAY['React', 'TypeScript', 'Design Systems']
  )
ON CONFLICT (id) DO NOTHING;

SELECT setval('users_id_seq', COALESCE((SELECT MAX(id) FROM users), 1), true);

INSERT INTO jobs (
  id,
  employer_id,
  title,
  company_name,
  location,
  employment_type,
  experience_level,
  salary_min,
  salary_max,
  description,
  requirements,
  responsibilities,
  perks,
  is_remote,
  is_featured,
  status
) VALUES
  (
    1,
    1,
    'Senior Frontend Engineer',
    'Northstar Labs',
    'Remote / Bengaluru',
    'Full-time',
    'Senior',
    1800000,
    2600000,
    'Lead the frontend architecture for a multi-product hiring platform used by enterprise customers.',
    '5+ years with React or similar frameworks
Experience shipping complex product interfaces
Strong understanding of performance and accessibility',
    'Own key user journeys across dashboards and workflows
Collaborate with design, backend, and product leadership
Mentor mid-level frontend developers',
    'Remote-first team
Learning budget
Quarterly offsites',
    true,
    true,
    'published'
  ),
  (
    2,
    1,
    'Product Designer',
    'Northstar Labs',
    'Mumbai / Hybrid',
    'Full-time',
    'Mid-level',
    1200000,
    1800000,
    'Design candidate and employer experiences that improve hiring clarity and conversion.',
    '3+ years in product design
Portfolio with SaaS or marketplace work
Strong UX writing instincts',
    'Create end-to-end workflows
Run discovery and usability sessions
Translate insight into polished UI',
    'Hybrid schedule
Health cover
Home office setup support',
    false,
    true,
    'published'
  ),
  (
    3,
    1,
    'Node.js Backend Developer',
    'Northstar Labs',
    'Delhi NCR',
    'Contract',
    'Mid-level',
    1000000,
    1600000,
    'Build APIs, integrations, and reporting pipelines for a growing recruiting product.',
    'Experience with Node.js and PostgreSQL
API design and authentication knowledge
Comfort with cloud deployment',
    'Develop and maintain backend services
Optimize SQL queries
Implement integration endpoints',
    'Flexible contract
Potential full-time conversion
Async-first culture',
    false,
    false,
    'published'
  )
ON CONFLICT (id) DO NOTHING;

SELECT setval('jobs_id_seq', COALESCE((SELECT MAX(id) FROM jobs), 1), true);

INSERT INTO applications (
  id,
  job_id,
  candidate_id,
  cover_letter,
  resume_path,
  resume_original_name,
  status
) VALUES
  (
    1,
    1,
    2,
    'I have spent the last four years building React interfaces for SaaS products and would be excited to contribute to Northstar Labs.',
    '/uploads/demo-resume.pdf',
    'nisha-kapoor-resume.pdf',
    'reviewing'
  )
ON CONFLICT (job_id, candidate_id) DO NOTHING;

SELECT setval('applications_id_seq', COALESCE((SELECT MAX(id) FROM applications), 1), true);
