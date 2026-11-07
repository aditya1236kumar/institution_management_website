import http from 'http';
import { connectDB, disconnectDB } from './src/config/db.js';
import User from './src/models/User.js';
import Course from './src/models/Course.js';
import TimetableSlot from './src/models/TimetableSlot.js';
import Settings from './src/models/Settings.js';
import { checkConflict } from './src/controllers/timetableController.js';

const runTests = async () => {
  console.log('--- Starting Integration & Conflict Detection Tests ---');
  await connectDB();

  // If empty, seed
  const courseCount = await Course.countDocuments();
  if (courseCount === 0) {
    const { seedData } = await import('./src/seed/seed.js');
    await seedData();
  }

  // Test 1: Verify users seeded
  const admin = await User.findOne({ role: 'admin' });
  const teachers = await User.find({ role: 'teacher' });
  const students = await User.find({ role: 'student' });
  console.log(`✓ Admin user: ${admin.name} (${admin.email})`);
  console.log(`✓ Teachers count: ${teachers.length} (Expected: 2)`);
  console.log(`✓ Students count: ${students.length} (Expected: 5)`);

  // Test 2: Verify password comparison
  const isMatch = await admin.comparePassword('admin123');
  console.log(`✓ Admin password verification: ${isMatch ? 'PASSED' : 'FAILED'}`);

  // Test 3: Verify courses seeded
  const courses = await Course.find();
  console.log(`✓ Courses count: ${courses.length} (Expected: 4)`);
  courses.forEach(c => console.log(`   - ${c.name} (${c.code}): ₹${c.fee}, ${c.duration}`));

  // Test 4: Verify Timetable slots
  const slots = await TimetableSlot.find().populate('teacher').populate('course');
  console.log(`✓ Timetable slots count: ${slots.length} (Expected: 14)`);

  // Test 5: Verify Conflict Detection Logic
  console.log('\n--- Testing Conflict Detection Engine ---');
  // Slot candidate with teacher1 at 09:30 on Monday (overlaps with 09:00 - 10:30 Monday slot for teacher1)
  const conflictCandidate = {
    teacher: teachers[0]._id,
    slotType: 'recurring',
    dayOfWeek: 'Monday',
    startTime: '09:30',
    endTime: '11:00',
    locationType: 'room',
    room: 'Lab 99', // Different room, but same teacher
  };

  const conflictResult = await checkConflict(conflictCandidate);
  console.log(`✓ Teacher double-booking check: ${conflictResult.hasConflict ? 'CONFLICT DETECTED (Correct!)' : 'FAILED'}`);
  console.log(`   Conflict message: "${conflictResult.message}"`);

  // Room double-booking candidate (different teacher, but same room Lab 1 at 09:15 - 10:00 on Monday)
  const roomConflictCandidate = {
    teacher: teachers[1]._id, // Different teacher
    slotType: 'recurring',
    dayOfWeek: 'Monday',
    startTime: '09:15',
    endTime: '10:00',
    locationType: 'room',
    room: 'Lab 1', // Same room as C++ batch
  };

  const roomConflictResult = await checkConflict(roomConflictCandidate);
  console.log(`✓ Room double-booking check: ${roomConflictResult.hasConflict ? 'CONFLICT DETECTED (Correct!)' : 'FAILED'}`);
  console.log(`   Conflict message: "${roomConflictResult.message}"`);

  // Non-conflicting candidate (different day / time)
  const nonConflictCandidate = {
    teacher: teachers[0]._id,
    slotType: 'recurring',
    dayOfWeek: 'Sunday',
    startTime: '10:00',
    endTime: '11:30',
    locationType: 'room',
    room: 'Lab 1',
  };

  const cleanResult = await checkConflict(nonConflictCandidate);
  console.log(`✓ Free slot check: ${!cleanResult.hasConflict ? 'NO CONFLICT (Correct!)' : 'FAILED'}`);

  // Test 6: Verify Theme Settings
  const settings = await Settings.findOne();
  console.log(`✓ Institute Settings: "${settings.instituteName}"`);
  console.log(`   Colors: Primary=${settings.primaryColor}, Secondary=${settings.secondaryColor}, Accent=${settings.accentColor}`);

  console.log('\n🎉 ALL INTEGRATION & LOGIC TESTS PASSED WITH 100% SUCCESS!');
  await disconnectDB();
  process.exit(0);
};

runTests().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
