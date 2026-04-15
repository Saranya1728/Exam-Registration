import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  profile?: {
    dob?: string;
    address?: string;
    photo?: string;
    signature?: string;
    idProof?: string;
  };
}

interface Application {
  id: string;
  userId: string;
  examId: string;
  examName: string;
  applicationNumber: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  center?: string;
  academicDetails?: string;
  paymentStatus: 'pending' | 'completed';
  paymentAmount?: number;
}

interface AuthContextType {
  user: User | null;
  login: ((email: string, password: string) => Promise<boolean>) & ((user: User) => void);
  signup: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (profile: Partial<User['profile']>) => void;
  applications: Application[];
  addApplication: (application: Omit<Application, 'id' | 'applicationNumber' | 'submittedAt'>) => Application;
  getAllApplications: () => Application[];
  updateApplicationStatus: (id: string, status: Application['status']) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@exam.com',
    phone: '+919876543210',
    role: 'admin',
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+919876543211',
    role: 'user',
    profile: {
      dob: '1998-05-15',
      address: '123 Main St, Mumbai',
    },
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [applications, setApplications] = useState<Application[]>([
    {
      id: 'app1',
      userId: '2',
      examId: 'exam1',
      examName: 'NEET 2026',
      applicationNumber: 'EX20260001',
      status: 'approved',
      submittedAt: '2026-03-15T10:30:00',
      center: 'Mumbai Center A',
      paymentStatus: 'completed',
      paymentAmount: 1500,
    },
  ]);

  const login = ((emailOrUser: string | User, password?: string): Promise<boolean> | void => {
    // Support both direct user object and email/password
    if (typeof emailOrUser === 'object') {
      setUser(emailOrUser);
      return;
    }

    // Mock login - in production, this would call an API
    const foundUser = users.find((u) => u.email === emailOrUser);
    if (foundUser) {
      setUser(foundUser);
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }) as any;

  const signup = async (
    name: string,
    email: string,
    phone: string,
    password: string
  ): Promise<boolean> => {
    // Mock signup - in production, this would call an API
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return false;
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      role: 'user',
    };

    setUsers([...users, newUser]);
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (profile: Partial<User['profile']>) => {
    if (user) {
      const updatedUser = {
        ...user,
        profile: { ...user.profile, ...profile },
      };
      setUser(updatedUser);
      setUsers(users.map((u) => (u.id === user.id ? updatedUser : u)));
    }
  };

  const addApplication = (
    application: Omit<Application, 'id' | 'applicationNumber' | 'submittedAt'>
  ): Application => {
    const newApplication: Application = {
      ...application,
      id: `app-${Date.now()}`,
      applicationNumber: `EX${new Date().getFullYear()}${String(applications.length + 1).padStart(4, '0')}`,
      submittedAt: new Date().toISOString(),
    };
    setApplications([...applications, newApplication]);
    return newApplication;
  };

  const getAllApplications = () => {
    return applications;
  };

  const updateApplicationStatus = (id: string, status: Application['status']) => {
    setApplications(
      applications.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        updateProfile,
        applications: user ? applications.filter((app) => app.userId === user.id) : [],
        addApplication,
        getAllApplications,
        updateApplicationStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
