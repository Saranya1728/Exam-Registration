import { createBrowserRouter, Navigate } from 'react-router';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import ExamsList from './pages/ExamsList';
import ApplicationForm from './pages/ApplicationForm';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation';
import HallTicket from './pages/HallTicket';
import Admin from './pages/Admin';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/dashboard',
    element: <Dashboard />,
  },
  {
    path: '/profile',
    element: <Profile />,
  },
  {
    path: '/exams',
    element: <ExamsList />,
  },
  {
    path: '/apply/:examId',
    element: <ApplicationForm />,
  },
  {
    path: '/payment/:applicationId',
    element: <Payment />,
  },
  {
    path: '/confirmation/:applicationId',
    element: <Confirmation />,
  },
  {
    path: '/hall-ticket/:applicationId',
    element: <HallTicket />,
  },
  {
    path: '/admin',
    element: <Navigate to="/admin/login" replace />,
  },
  {
    path: '/admin/login',
    element: <AdminLogin />,
  },
  {
    path: '/admin/dashboard',
    element: <AdminDashboard />,
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);
