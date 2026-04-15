import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { examsList } from '../data/exams';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, Download, Printer } from 'lucide-react';

export default function HallTicket() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const { user, applications } = useAuth();

  const application = applications.find((app) => app.id === applicationId);
  const exam = examsList.find((e) => e.id === application?.examId);

  if (!application || !exam) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="pt-6">
            <p>Application not found or not approved yet</p>
            <Button onClick={() => navigate('/dashboard')} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (application.status !== 'approved') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="mb-4">Hall ticket is not available yet. Your application is {application.status}.</p>
            <Button onClick={() => navigate('/dashboard')}>
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Simulate download
    alert('Hall ticket downloaded! (This is a simulation)');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Hidden in print */}
      <header className="bg-white border-b print:hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <Button variant="ghost" onClick={() => navigate('/dashboard')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold ml-4">Hall Ticket</h1>
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleDownload} variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Print
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hall Ticket Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-white">
          <CardHeader className="border-b-4 border-blue-600">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-2">ADMIT CARD / HALL TICKET</h1>
              <h2 className="text-xl font-semibold text-blue-600">{exam.name}</h2>
              <p className="text-gray-600 mt-1">{exam.description}</p>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            {/* Application Number */}
            <div className="bg-gray-100 p-4 rounded-lg mb-6 text-center">
              <p className="text-sm text-gray-600 mb-1">Application Number</p>
              <p className="text-2xl font-bold">{application.applicationNumber}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Candidate Details */}
              <div className="md:col-span-2 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Candidate Name</p>
                    <p className="font-semibold">{user?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date of Birth</p>
                    <p className="font-semibold">
                      {user?.profile?.dob ? new Date(user.profile.dob).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold">{user?.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-semibold">{user?.phone}</p>
                  </div>
                </div>
              </div>

              {/* Photo Placeholder */}
              <div className="border-2 border-gray-300 rounded-lg p-2 flex items-center justify-center h-40">
                <div className="text-center text-gray-400">
                  <p className="text-sm">Candidate Photo</p>
                  {user?.profile?.photo && (
                    <p className="text-xs mt-2">Photo uploaded</p>
                  )}
                </div>
              </div>
            </div>

            {/* Exam Details */}
            <div className="border-t-2 border-b-2 border-gray-200 py-4 mb-6">
              <h3 className="font-bold mb-4">Examination Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Exam Date</p>
                  <p className="font-semibold">{new Date(exam.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Reporting Time</p>
                  <p className="font-semibold">9:00 AM</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Exam Start Time</p>
                  <p className="font-semibold">10:00 AM</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-semibold">3 Hours</p>
                </div>
              </div>
            </div>

            {/* Center Details */}
            <div className="mb-6">
              <h3 className="font-bold mb-4">Examination Center</h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="font-semibold text-lg mb-2">{application.center}</p>
                <p className="text-sm text-gray-600">
                  Full address will be provided 3 days before the exam
                </p>
              </div>
            </div>

            {/* Instructions */}
            <div className="border-t-2 border-gray-200 pt-4">
              <h3 className="font-bold mb-3">Important Instructions</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Candidates must bring this hall ticket to the examination center</li>
                <li>• Original photo ID proof (Aadhar Card/Passport/Driving License) is mandatory</li>
                <li>• Reporting time is strict. Late entries will not be allowed</li>
                <li>• Mobile phones and electronic devices are strictly prohibited</li>
                <li>• Candidates should reach the center at least 30 minutes before exam time</li>
                <li>• Only blue/black ball point pen is allowed</li>
                <li>• Rough sheets will be provided at the examination center</li>
              </ul>
            </div>

            {/* Signature Placeholder */}
            <div className="grid grid-cols-2 gap-8 mt-8 pt-4 border-t">
              <div className="border-b-2 border-gray-300 pb-2">
                <p className="text-xs text-gray-600 text-center mt-12">Candidate Signature</p>
              </div>
              <div className="border-b-2 border-gray-300 pb-2">
                <p className="text-xs text-gray-600 text-center mt-12">Authorized Signatory</p>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-6 text-xs text-gray-500">
              <p>This is a computer-generated document and does not require a physical signature</p>
              <p className="mt-1">For queries, contact: support@examportal.com | +91-1800-XXX-XXXX</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
