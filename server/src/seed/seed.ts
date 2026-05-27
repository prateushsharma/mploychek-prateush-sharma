import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, UserRole, Record } from '../models';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mploychek';

const seedUsers = [
  {
    userId: 'admin01',
    email: 'admin@mploychek.com',
    password: 'Admin@123',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    role: UserRole.ADMIN,
    department: 'IT Administration',
    isActive: true,
  },
  {
    userId: 'user01',
    email: 'priya@mploychek.com',
    password: 'User@123',
    firstName: 'Priya',
    lastName: 'Sharma',
    role: UserRole.GENERAL,
    department: 'Human Resources',
    isActive: true,
  },
  {
    userId: 'user02',
    email: 'arjun@mploychek.com',
    password: 'User@123',
    firstName: 'Arjun',
    lastName: 'Patel',
    role: UserRole.GENERAL,
    department: 'Engineering',
    isActive: true,
  },
  {
    userId: 'user03',
    email: 'meena@mploychek.com',
    password: 'User@123',
    firstName: 'Meena',
    lastName: 'Iyer',
    role: UserRole.GENERAL,
    department: 'Finance',
    isActive: false,
  },
];

const seedRecords = [
  // Records for user01
  {
    userId: 'user01',
    title: 'Employment Verification - TCS',
    category: 'Employment',
    status: 'verified' as const,
    details: 'Verified employment at TCS Ltd from 2019-2022 as Software Developer',
    verifiedAt: new Date('2024-03-15'),
  },
  {
    userId: 'user01',
    title: 'B.Tech Degree - VIT Vellore',
    category: 'Education',
    status: 'verified' as const,
    details: 'Bachelor of Technology in Computer Science, graduated 2019',
    verifiedAt: new Date('2024-02-10'),
  },
  {
    userId: 'user01',
    title: 'Address Proof - Bangalore',
    category: 'Address',
    status: 'pending' as const,
    details: 'Current residential address verification in progress',
    verifiedAt: null,
  },
  // Records for user02
  {
    userId: 'user02',
    title: 'Employment Verification - Infosys',
    category: 'Employment',
    status: 'verified' as const,
    details: 'Verified employment at Infosys from 2020-2024 as DevOps Engineer',
    verifiedAt: new Date('2024-06-20'),
  },
  {
    userId: 'user02',
    title: 'Criminal Background Check',
    category: 'Criminal',
    status: 'verified' as const,
    details: 'No criminal records found – all clear',
    verifiedAt: new Date('2024-05-05'),
  },
  {
    userId: 'user02',
    title: 'Professional Reference - Manager',
    category: 'Reference',
    status: 'rejected' as const,
    details: 'Reference contact unreachable after 3 attempts',
    verifiedAt: null,
  },
  {
    userId: 'user02',
    title: 'Aadhaar Identity Verification',
    category: 'Identity',
    status: 'pending' as const,
    details: 'Identity document submitted, awaiting verification',
    verifiedAt: null,
  },
  // Records for user03
  {
    userId: 'user03',
    title: 'Employment History - Wipro',
    category: 'Employment',
    status: 'verified' as const,
    details: 'Confirmed role as Financial Analyst at Wipro, 2018-2021',
    verifiedAt: new Date('2024-01-22'),
  },
  {
    userId: 'user03',
    title: 'MBA - IIM Ahmedabad',
    category: 'Education',
    status: 'pending' as const,
    details: 'Degree verification request sent to institution',
    verifiedAt: null,
  },
];

async function seed(): Promise<void> {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Record.deleteMany({});
    console.log('Cleared existing data');

    // Insert users
    await User.create(seedUsers);
    console.log(`Seeded ${seedUsers.length} users`);

    // Insert records
    await Record.create(seedRecords);
    console.log(`Seeded ${seedRecords.length} records`);

    console.log('\n--- Seed Credentials ---');
    console.log('Admin:   admin01 / Admin@123 (role: Admin)');
    console.log('User 1:  user01  / User@123  (role: General User)');
    console.log('User 2:  user02  / User@123  (role: General User)');
    console.log('User 3:  user03  / User@123  (role: General User, inactive)');
  } catch (error) {
    console.error('Seed failed:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
