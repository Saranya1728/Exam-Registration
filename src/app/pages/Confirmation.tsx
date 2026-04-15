import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { CheckCircle, Download, Home, FileText } from 'lucide-react';

export default function Confirmation() {
  const { applicationId } = useParams();
  const navigate = useNavigate();
  const { applications } = useAuth();

  const application = applications.find((app) => app.id === applicationId);

  if (!application) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="pt-6">
            <p>Application not found</p>
            <Button onClick={() => navigate('/dashboard')} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const downloadReceipt = () => {
    // Simulate receipt download
    const receiptData = `
EXAM REGISTRATION RECEIPT
========================

Application Number: ${application.applicationNumber}
Exam: ${application.examName}
Date: ${new Date(application.submittedAt).toLocaleDateString()}
Amount Paid: ₹${application.paymentAmount}
Status: ${application.status}

This is a computer-generated receipt.
    `;

    const blob = new Blob([receiptData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${application.applicationNumber}.txt`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle className="h-16 w-16 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">Registration Successful!</CardTitle>
          <p className="text-gray-600 mt-2">
            Your application has been submitted successfully
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Application Details */}
          <div className="bg-blue-50 p-6 rounded-lg space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Application Number</span>
              <span className="font-bold text-lg text-blue-600">
                {application.applicationNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Exam</span>
              <span className="font-medium">{application.examName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Submitted On</span>
              <span className="font-medium">
                {new Date(application.submittedAt).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Exam Center</span>
              <span className="font-medium">{application.center}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Amount Paid</span>
              <span className="font-medium">₹{application.paymentAmount}</span>
            </div>
          </div>

          {/* Next Steps */}
          <div className="border-l-4 border-blue-600 pl-4">
            <h3 className="font-semibold mb-2">Next Steps:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Your application is under review</li>
              <li>• You will receive a confirmation email shortly</li>
              <li>• Hall ticket will be available 7 days before the exam</li>
              <li>• Check your dashboard regularly for updates</li>
            </ul>
          </div>

          {/* Important Note */}
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Important:</strong> Please save your application number{' '}
              <span className="font-bold">{application.applicationNumber}</span> for future reference.
              You can download your hall ticket from the dashboard once it's available.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button onClick={downloadReceipt} variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download Receipt
            </Button>
            <Button onClick={() => navigate('/dashboard')}>
              <Home className="mr-2 h-4 w-4" />
              Go to Dashboard
            </Button>
          </div>

          <div className="text-center">
            <Button
              variant="link"
              onClick={() => navigate('/exams')}
              className="text-blue-600"
            >
              <FileText className="mr-2 h-4 w-4" />
              Apply for Another Exam
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
