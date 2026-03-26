import { query } from "../config/db.js";

export const createUser = async ({
  fullName,
  email,
  passwordHash,
  role,
  companyName = null
}) => {
  const result = await query(
    `INSERT INTO users (full_name, email, password_hash, role, company_name)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [fullName, email.toLowerCase(), passwordHash, role, companyName]
  );

  return result.rows[0];
};

export const findUserByEmail = async (email) => {
  const result = await query("SELECT * FROM users WHERE email = $1", [email.toLowerCase()]);
  return result.rows[0] || null;
};

export const findUserById = async (userId) => {
  const result = await query("SELECT * FROM users WHERE id = $1", [userId]);
  return result.rows[0] || null;
};

export const updateUserProfile = async (userId, profile) => {
  const {
    fullName,
    headline,
    bio,
    location,
    website,
    companyName,
    companySize,
    skills
  } = profile;

  const result = await query(
    `UPDATE users
     SET full_name = COALESCE($2, full_name),
         headline = COALESCE($3, headline),
         bio = COALESCE($4, bio),
         location = COALESCE($5, location),
         website = COALESCE($6, website),
         company_name = COALESCE($7, company_name),
         company_size = COALESCE($8, company_size),
         skills = COALESCE($9, skills),
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [userId, fullName, headline, bio, location, website, companyName, companySize, skills]
  );

  return result.rows[0];
};
