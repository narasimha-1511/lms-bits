import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { config } from './config/env.js';
import User from './models/User.js';
import Course from './models/Course.js';
import Enrollment from './models/Enrollment.js';
import VideoRecord from './models/VideoRecord.js';
import Quiz from './models/Quiz.js';

async function seed() {
  await mongoose.connect(config.mongodbUri);
  console.log('Connected to MongoDB for seeding...');

  // Clear existing data
  await User.deleteMany({});
  await Course.deleteMany({});
  await Enrollment.deleteMany({});
  await VideoRecord.deleteMany({});
  await Quiz.deleteMany({});
  console.log('Cleared existing data.');

  // ── Users ──
  const password = await bcrypt.hash('password123', 10);

  const instructor = await User.create({
    email: 'instructor@skillnest.com',
    passwordHash: password,
    name: 'Dr. Sarah Chen',
    role: 'instructor',
  });

  const instructor2 = await User.create({
    email: 'prof@skillnest.com',
    passwordHash: password,
    name: 'Prof. James Miller',
    role: 'instructor',
  });

  const student = await User.create({
    email: 'student@skillnest.com',
    passwordHash: password,
    name: 'Alex Kumar',
    role: 'student',
  });

  const student2 = await User.create({
    email: 'learner@skillnest.com',
    passwordHash: password,
    name: 'Priya Sharma',
    role: 'student',
  });

  console.log('Created 4 users.');

  // ── Courses ──
  const course1 = await Course.create({
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript. Build your first website from scratch with hands-on projects and real-world examples.',
    instructorId: instructor._id,
  });

  const course2 = await Course.create({
    title: 'Data Structures & Algorithms',
    description: 'Master essential data structures like arrays, linked lists, trees, and graphs. Learn algorithmic techniques including sorting, searching, and dynamic programming.',
    instructorId: instructor._id,
  });

  const course3 = await Course.create({
    title: 'Machine Learning Fundamentals',
    description: 'Explore the world of ML from linear regression to neural networks. Hands-on projects with Python, scikit-learn, and TensorFlow.',
    instructorId: instructor2._id,
  });

  const course4 = await Course.create({
    title: 'Cloud Computing with AWS',
    description: 'Deploy scalable applications on AWS. Learn EC2, S3, Lambda, DynamoDB, and more through practical labs and real architectures.',
    instructorId: instructor2._id,
  });

  const course5 = await Course.create({
    title: 'Mobile App Development with React Native',
    description: 'Build cross-platform mobile apps for iOS and Android using React Native. From setup to App Store deployment.',
    instructorId: instructor._id,
  });

  console.log('Created 5 courses.');

  // ── Enrollments ──
  await Enrollment.create([
    { userId: student._id, courseId: course1._id },
    { userId: student._id, courseId: course2._id },
    { userId: student._id, courseId: course3._id },
    { userId: student2._id, courseId: course1._id },
    { userId: student2._id, courseId: course4._id },
  ]);

  console.log('Created 5 enrollments.');

  // ── Video Records (using free sample MP4s) ──
  // These are publicly available sample videos for testing
  const sampleVideos = [
    // Course 1: Web Dev
    {
      courseId: course1._id,
      publicId: 'webdev-intro-html',
      url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
      title: 'HTML Basics - Document Structure',
      duration: 62,
      order: 1,
    },
    {
      courseId: course1._id,
      publicId: 'webdev-intro-css',
      url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4',
      title: 'CSS Fundamentals - Selectors & Layout',
      duration: 120,
      order: 2,
    },
    {
      courseId: course1._id,
      publicId: 'webdev-intro-js',
      url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_5mb.mp4',
      title: 'JavaScript Basics - Variables & Functions',
      duration: 300,
      order: 3,
    },
    // Course 2: DSA
    {
      courseId: course2._id,
      publicId: 'dsa-arrays',
      url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
      title: 'Arrays & Time Complexity',
      duration: 62,
      order: 1,
    },
    {
      courseId: course2._id,
      publicId: 'dsa-linked-lists',
      url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4',
      title: 'Linked Lists - Singly & Doubly',
      duration: 120,
      order: 2,
    },
    // Course 3: ML
    {
      courseId: course3._id,
      publicId: 'ml-linear-regression',
      url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_2mb.mp4',
      title: 'Linear Regression from Scratch',
      duration: 120,
      order: 1,
    },
    // Course 4: AWS
    {
      courseId: course4._id,
      publicId: 'aws-ec2-intro',
      url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
      title: 'Getting Started with EC2',
      duration: 62,
      order: 1,
    },
  ];

  await VideoRecord.create(sampleVideos);
  console.log(`Created ${sampleVideos.length} video records.`);

  // ── Quizzes ──
  await Quiz.create([
    {
      videoId: 'webdev-intro-html',
      courseId: course1._id,
      quizzes: [
        {
          time: 15,
          question: 'What does HTML stand for?',
          options: [
            'Hyper Text Markup Language',
            'High Tech Modern Language',
            'Hyper Transfer Markup Language',
            'Home Tool Markup Language',
          ],
          answer: 0,
        },
        {
          time: 40,
          question: 'Which tag is used for the largest heading in HTML?',
          options: ['<heading>', '<h6>', '<h1>', '<head>'],
          answer: 2,
        },
      ],
    },
    {
      videoId: 'webdev-intro-css',
      courseId: course1._id,
      quizzes: [
        {
          time: 30,
          question: 'Which CSS property changes the text color?',
          options: ['font-color', 'text-color', 'color', 'text-style'],
          answer: 2,
        },
        {
          time: 80,
          question: 'What does "display: flex" do?',
          options: [
            'Makes the element invisible',
            'Creates a flexible box layout',
            'Makes text bold',
            'Adds a border',
          ],
          answer: 1,
        },
      ],
    },
    {
      videoId: 'webdev-intro-js',
      courseId: course1._id,
      quizzes: [
        {
          time: 20,
          question: 'Which keyword declares a constant in JavaScript?',
          options: ['var', 'let', 'const', 'define'],
          answer: 2,
        },
        {
          time: 60,
          question: 'What is the output of typeof null?',
          options: ['"null"', '"undefined"', '"object"', '"boolean"'],
          answer: 2,
        },
        {
          time: 180,
          question: 'Which array method adds an element to the end?',
          options: ['.add()', '.push()', '.append()', '.insert()'],
          answer: 1,
        },
      ],
    },
    {
      videoId: 'dsa-arrays',
      courseId: course2._id,
      quizzes: [
        {
          time: 20,
          question: 'What is the time complexity of accessing an array element by index?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'],
          answer: 2,
        },
        {
          time: 45,
          question: 'What happens when you insert at the beginning of an array?',
          options: [
            'O(1) - constant time',
            'O(n) - all elements shift',
            'O(log n) - binary operation',
            'Not possible in arrays',
          ],
          answer: 1,
        },
      ],
    },
    {
      videoId: 'dsa-linked-lists',
      courseId: course2._id,
      quizzes: [
        {
          time: 30,
          question: 'What is the main advantage of a linked list over an array?',
          options: [
            'Faster random access',
            'Less memory usage',
            'O(1) insertion at the beginning',
            'Better cache performance',
          ],
          answer: 2,
        },
      ],
    },
    {
      videoId: 'ml-linear-regression',
      courseId: course3._id,
      quizzes: [
        {
          time: 25,
          question: 'What does linear regression predict?',
          options: [
            'Categories/classes',
            'A continuous numeric value',
            'True or false',
            'Clusters of data',
          ],
          answer: 1,
        },
        {
          time: 80,
          question: 'What is the cost function commonly used in linear regression?',
          options: [
            'Cross-entropy loss',
            'Hinge loss',
            'Mean Squared Error (MSE)',
            'Log loss',
          ],
          answer: 2,
        },
      ],
    },
  ]);

  console.log('Created quizzes for 6 videos.');

  // ── Summary ──
  console.log('\n=== Seed Complete ===');
  console.log('Login credentials (all use password: password123):');
  console.log('  Instructor: instructor@skillnest.com');
  console.log('  Instructor: prof@skillnest.com');
  console.log('  Student:    student@skillnest.com');
  console.log('  Student:    learner@skillnest.com');

  await mongoose.disconnect();
  console.log('\nDisconnected. Seed finished.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
