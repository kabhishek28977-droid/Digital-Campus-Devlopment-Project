'use strict';

/* Sample data used across the site (frontend-only demo). */

const NOTICES = [
  { id: 1, title: 'End Semester Exam Form Fill-up', category: 'Examination', date: '2026-12-18', important: true,
    description: 'Online exam form fill-up for the odd semester begins on 5 January. Pay fees at the accounts section before the last date.' },
  { id: 2, title: 'Campus Placement Drive: TechNova', category: 'Placement', date: '2026-12-17', important: true,
    description: 'TechNova Solutions will visit on 12 January for final-year CSE and ECE students. Register on the placement cell portal.' },
  { id: 3, title: 'Revised Academic Calendar 2026-27', category: 'Academic', date: '2026-12-15', important: false,
    description: 'The revised calendar with updated internal assessment dates is available. Departments will share printed copies.' },
  { id: 4, title: 'TechYug 26 Registrations Open', category: 'Technical Events', date: '2026-12-14', important: true,
    description: 'Registrations for Hackathon, Coding Competition and Web Designing are open for all branches. Teams of up to 3 members.' },
  { id: 5, title: 'Winter Break Holiday Notice', category: 'General Announcements', date: '2026-12-12', important: false,
    description: 'The college will remain closed from 25 to 31 December for winter break. The library will be open on 28 December.' },
  { id: 6, title: 'Internal Assessment Marks Display', category: 'Academic', date: '2026-12-10', important: false,
    description: 'Semester 7 internal marks are displayed on department notice boards. Report errors to your HOD within 3 days.' },
  { id: 7, title: 'Admit Card Distribution Schedule', category: 'Examination', date: '2026-12-08', important: true,
    description: 'Admit cards will be issued by the examination cell on working days between 11 AM and 3 PM with a valid ID card.' },
  { id: 8, title: 'Library Book Return Reminder', category: 'General Announcements', date: '2026-12-05', important: false,
    description: 'Return issued books before 20 December to avoid fines. No-dues certificates need a cleared library record.' }
];

const EVENTS = [
  { id: 1, name: 'CodeSprint Hackathon', category: 'Technical', date: '2027-01-16', icon: '💻',
    description: 'A 24-hour build marathon to solve real campus problems with code.' },
  { id: 2, name: 'Competitive Coding Contest', category: 'Technical', date: '2027-01-17', icon: '⌨️',
    description: 'Solve algorithmic problems against the clock. Prizes for the top five.' },
  { id: 3, name: 'Web Designing Challenge', category: 'Technical', date: '2027-01-17', icon: '🎨',
    description: 'Design and deploy a responsive website within the time limit.' },
  { id: 4, name: 'Technical Quiz', category: 'Academic', date: '2027-01-18', icon: '🧠',
    description: 'Rounds on engineering basics, computer science and current technology.' },
  { id: 5, name: 'Gaming Arena', category: 'Cultural', date: '2027-01-18', icon: '🎮',
    description: 'Squad-based tournament and solo showdowns in popular titles.' },
  { id: 6, name: 'Project Exhibition', category: 'Academic', date: '2027-01-19', icon: '🔬',
    description: 'Departments present working prototypes and final-year projects.' }
];

const RESOURCES = [
  { id: 1, subject: 'Data Structures & Algorithms', code: 'CSE-401', semester: 4, branch: 'CSE', type: 'Notes' },
  { id: 2, subject: 'Data Structures & Algorithms', code: 'CSE-401', semester: 4, branch: 'CSE', type: 'Previous Year Papers' },
  { id: 3, subject: 'Operating Systems', code: 'CSE-502', semester: 5, branch: 'CSE', type: 'Syllabus' },
  { id: 4, subject: 'Database Management Systems', code: 'CSE-503', semester: 5, branch: 'CSE', type: 'Important Questions' },
  { id: 5, subject: 'Computer Networks', code: 'CSE-701', semester: 7, branch: 'CSE', type: 'Notes' },
  { id: 6, subject: 'Computer Networks', code: 'CSE-701', semester: 7, branch: 'CSE', type: 'Lab Resources' },
  { id: 7, subject: 'Engineering Mathematics III', code: 'MTH-301', semester: 3, branch: 'All', type: 'Previous Year Papers' },
  { id: 8, subject: 'Digital Electronics', code: 'ECE-304', semester: 3, branch: 'ECE', type: 'Lab Resources' }
];

const GALLERY = [
  { id: 1, title: 'Main Building', category: 'Campus', icon: '🏛️', image: "main-building1.webp" },
  { id: 2, title: 'Central Lawn', category: 'Campus', icon: '🌳', image: "image/.jpg" },
  { id: 3, title: 'Hackathon Finals', category: 'Technical', icon: '🏆' , image: "image/main-building.jpg"},
  { id: 4, title: 'Coding Contest', category: 'Technical', icon: '⌨️' , image: "image/main-building.jpg"},
  { id: 5, title: 'Annual Fest Drama', category: 'Cultural', icon: '🎭' , image: "image/main-building.jpg"},
  { id: 6, title: 'Cultural Night', category: 'Cultural', icon: '💃' , image: "image/main-building.jpg"},
  { id: 7, title: 'NSS Camp', category: 'Student Life', icon: '🤝' , image: "image/main-building.jpg"},
  { id: 8, title: 'Reading Hall', category: 'Student Life', icon: '📚', image: "image/main-building.jpg" },
  { id: 9, title: 'Electronics Lab', category: 'Labs', icon: '🔌', image: "image/main-building.jpg" },
  { id: 10, title: 'Computer Centre', category: 'Labs', icon: '🖥️', image: "image/main-building.jpg" }
];
