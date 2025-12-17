// Script to update Morph's profile with perfect stats
// Run this in Node.js or browser console after importing supabase

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vxmdbywycgpskkwgmtvj.supabase.co';
const supabaseKey = 'sb_publishable_Vr0wwvt-xkkuvtvabiry_w_OPAmkZBi'; // Your anon key

const supabase = createClient(supabaseUrl, supabaseKey);

async function updateMorphStats() {
  try {
    // Find Morph's user ID by email (name converts to morph@mxnfitness.com)
    const morphEmail = 'morph@mxnfitness.com';
    
    // Get auth user
    const { data: authUsers, error: authError } = await supabase.auth.admin.listUsers();
    
    if (authError) {
      console.error('Error fetching users:', authError);
      return;
    }
    
    const morphUser = authUsers.users.find(u => u.email === morphEmail);
    
    if (!morphUser) {
      console.log('Morph user not found. Creating...');
      // If Morph doesn't exist, you'll need to sign up first
      console.log('Please sign up as "Morph" first, then run this script again.');
      return;
    }
    
    const userId = morphUser.id;
    console.log('Found Morph user:', userId);
    
    // Update profile with perfect stats
    const { error: profileError } = await supabase
      .from('user_profiles')
      .upsert({
        id: userId,
        full_name: 'Morph',
        age: 28,
        gender: 'male',
        height_cm: 183,
        updated_at: new Date().toISOString(),
      });
    
    if (profileError) {
      console.error('Error updating profile:', profileError);
      return;
    }
    
    console.log('✅ Profile updated successfully!');
    
    // Add perfect BMI measurement
    const perfectWeight = 78;
    const perfectBMI = 23.3; // Calculated: 78 / (1.83)^2 = 23.3
    
    const { error: measurementError } = await supabase
      .from('body_measurements')
      .insert({
        user_id: userId,
        weight_kg: perfectWeight,
        bmi: perfectBMI,
        measurement_date: new Date().toISOString().split('T')[0],
        notes: 'Perfect stats - Ideal BMI',
      });
    
    if (measurementError) {
      console.error('Error adding measurement:', measurementError);
      return;
    }
    
    console.log('✅ Perfect stats set for Morph!');
    console.log('Name: Morph');
    console.log('Age: 28');
    console.log('Gender: Male');
    console.log('Height: 183 cm');
    console.log('Weight: 78 kg');
    console.log('BMI: 23.3 (Perfect!)');
    
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

// Run the function
updateMorphStats();

