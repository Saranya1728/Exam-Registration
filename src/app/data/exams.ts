export interface Exam {
  id: string;
  name: string;
  description: string;
  date: string;
  registrationDeadline: string;
  fee: number;
  eligibility: string;
  centers: string[];
  status: 'open' | 'closed';
}

export const examsList: Exam[] = [
  {
    id: 'exam1',
    name: 'NEET 2026',
    description: 'National Eligibility cum Entrance Test for Medical Courses',
    date: '2026-05-03',
    registrationDeadline: '2026-04-10',
    fee: 1500,
    eligibility: '12th Pass with Physics, Chemistry, Biology',
    centers: ['Mumbai Center A', 'Delhi Center B', 'Bangalore Center C', 'Chennai Center D'],
    status: 'open',
  },
  {
    id: 'exam2',
    name: 'JEE Main 2026',
    description: 'Joint Entrance Examination for Engineering Courses',
    date: '2026-04-20',
    registrationDeadline: '2026-04-05',
    fee: 1000,
    eligibility: '12th Pass with Physics, Chemistry, Mathematics',
    centers: ['Mumbai Center A', 'Delhi Center B', 'Bangalore Center C', 'Kolkata Center E'],
    status: 'open',
  },
  {
    id: 'exam3',
    name: 'GATE 2026',
    description: 'Graduate Aptitude Test in Engineering',
    date: '2026-02-15',
    registrationDeadline: '2026-02-01',
    fee: 1800,
    eligibility: 'Graduate in Engineering/Technology',
    centers: ['Mumbai Center A', 'Delhi Center B', 'Bangalore Center C', 'Hyderabad Center F'],
    status: 'closed',
  },
  {
    id: 'exam4',
    name: 'UPSC CSE 2026',
    description: 'Civil Services Examination',
    date: '2026-06-15',
    registrationDeadline: '2026-05-30',
    fee: 100,
    eligibility: 'Graduate from recognized university',
    centers: ['Mumbai Center A', 'Delhi Center B', 'Bangalore Center C', 'Chennai Center D', 'Kolkata Center E'],
    status: 'open',
  },
  {
    id: 'exam5',
    name: 'CAT 2026',
    description: 'Common Admission Test for MBA',
    date: '2026-11-28',
    registrationDeadline: '2026-09-15',
    fee: 2500,
    eligibility: 'Graduate with 50% marks',
    centers: ['Mumbai Center A', 'Delhi Center B', 'Bangalore Center C', 'Pune Center G'],
    status: 'open',
  },
];
