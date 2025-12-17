-- Update Morph's profile with perfect stats
-- Run this in Supabase SQL Editor: https://app.supabase.com/project/vxmdbywycgpskkwgmtvj/sql/new

-- Step 1: Find Morph's user (by name in user_profiles or email)
-- First, let's see if Morph exists
SELECT id, full_name, email 
FROM auth.users 
WHERE email LIKE '%morph%' OR email = 'morph@mxnfitness.com';

-- Step 2: Update user_profiles with perfect stats for Morph
UPDATE user_profiles
SET 
  full_name = 'Morph',
  age = 28,
  gender = 'male',
  height_cm = 183,
  updated_at = now()
WHERE full_name = 'Morph' 
   OR id IN (
     SELECT id FROM auth.users 
     WHERE email = 'morph@mxnfitness.com'
   );

-- Step 3: Add perfect BMI measurement for Morph
INSERT INTO body_measurements (user_id, weight_kg, bmi, measurement_date, notes)
SELECT 
  up.id,
  78.0 as weight_kg,
  23.3 as bmi,
  CURRENT_DATE as measurement_date,
  'Perfect stats - Ideal BMI' as notes
FROM user_profiles up
WHERE up.full_name = 'Morph'
  AND NOT EXISTS (
    SELECT 1 FROM body_measurements bm 
    WHERE bm.user_id = up.id 
    AND bm.measurement_date = CURRENT_DATE
  );

-- Step 4: Verify the update
SELECT 
  up.full_name,
  up.age,
  up.gender,
  up.height_cm,
  bm.weight_kg,
  bm.bmi,
  bm.measurement_date
FROM user_profiles up
LEFT JOIN body_measurements bm ON up.id = bm.user_id
WHERE up.full_name = 'Morph'
ORDER BY bm.measurement_date DESC
LIMIT 5;

