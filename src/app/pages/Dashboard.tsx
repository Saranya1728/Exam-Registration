import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { BookOpen, FileText, User, LogOut, Settings, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { examsList } from '../data/exams';

export default function Dashboard() {
  const { user, applications, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const availableExams = examsList.filter((exam) => exam.status === 'open');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Exam Portal</h1>
                <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {user?.role === 'admin' && (
                <Button variant="outline" onClick={() => navigate('/admin')}>
                  <Settings className="mr-2 h-4 w-4" />
                  Admin Panel
                </Button>
              )}
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/exams')}>
            <CardHeader className="flex flex-row items-center space-x-4 pb-2">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <CardTitle>Register for Exam</CardTitle>
                <CardDescription>Browse available exams</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{availableExams.length}</p>
              <p className="text-sm text-gray-600">Exams Open</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/profile')}>
            <CardHeader className="flex flex-row items-center space-x-4 pb-2">
              <div className="bg-green-100 p-3 rounded-lg">
                <User className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <CardTitle>My Profile</CardTitle>
                <CardDescription>Update your details</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{user?.profile?.dob ? 'Complete' : 'Incomplete'}</p>
              <p className="text-sm text-gray-600">Profile Status</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center space-x-4 pb-2">
              <div className="bg-purple-100 p-3 rounded-lg">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>Track your registrations</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{applications.length}</p>
              <p className="text-sm text-gray-600">Total Applications</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle>My Applications</CardTitle>
            <CardDescription>View and manage your exam registrations</CardDescription>
          </CardHeader>
          <CardContent>
            {applications.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">No applications yet</p>
                <Button onClick={() => navigate('/exams')}>
                  Browse Available Exams
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{app.examName}</h3>
                        <p className="text-sm text-gray-600">
                          Application No: {app.applicationNumber}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(app.status)}
                        <Badge
                          variant={
                            app.status === 'approved'
                              ? 'default'
                              : app.status === 'pending'
                              ? 'secondary'
                              : 'destructive'
                          }
                        >
                          {app.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600">
                        Submitted: {new Date(app.submittedAt).toLocaleDateString()}
                      </p>
                      {app.status === 'approved' && (
                        <Button
                          size="sm"
                          onClick={() => navigate(`/hall-ticket/${app.id}`)}
                        >
                          Download Hall Ticket
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Available Exams Preview */}
        <Card className="mt-6">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Available Exams</CardTitle>
                <CardDescription>Register for upcoming examinations</CardDescription>
              </div>
              <Button onClick={() => navigate('/exams')}>View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableExams.slice(0, 4).map((exam) => (
                <div key={exam.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <h3 className="font-semibold mb-2">{exam.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{exam.description}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">
                      Exam Date: {new Date(exam.date).toLocaleDateString()}
                    </span>
                    <span className="font-semibold text-blue-600">₹{exam.fee}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
