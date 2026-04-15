import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { examsList } from '../data/exams';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '../components/ui/alert';

export default function ApplicationForm() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { user, addApplication } = useAuth();

  const exam = examsList.find((e) => e.id === examId);

  const [formData, setFormData] = useState({
    center: '',
    academicDetails: '',
  });

  if (!exam) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="pt-6">
            <p>Exam not found</p>
            <Button onClick={() => navigate('/exams')} className="mt-4">
              Back to Exams
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.profile?.dob || !user?.profile?.address) {
      toast.error('Please complete your profile first');
      navigate('/profile');
      return;
    }

    // Create application
    const application = addApplication({
      userId: user.id,
      examId: exam.id,
      examName: exam.name,
      status: 'pending',
      center: formData.center,
      academicDetails: formData.academicDetails,
      paymentStatus: 'pending',
      paymentAmount: exam.fee,
    });

    toast.success('Application submitted! Redirecting to payment...');
    setTimeout(() => {
      navigate(`/payment/${application.id}`);
    }, 1000);
  };

  const isProfileIncomplete = !user?.profile?.dob || !user?.profile?.address;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button variant="ghost" onClick={() => navigate('/exams')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold ml-4">Application Form</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isProfileIncomplete && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Please complete your profile before applying.{' '}
              <Button variant="link" className="p-0 h-auto" onClick={() => navigate('/profile')}>
                Go to Profile
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle>{exam.name}</CardTitle>
            <CardDescription>
              Fill in the details below to register for this examination
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Exam Details */}
              <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Exam Date:</span>
                  <span className="text-sm font-medium">
                    {new Date(exam.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Registration Fee:</span>
                  <span className="text-sm font-medium">₹{exam.fee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Eligibility:</span>
                  <span className="text-sm font-medium">{exam.eligibility}</span>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-4">
                <h3 className="font-semibold">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={user?.name} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input value={user?.email} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Date of Birth</Label>
                    <Input value={user?.profile?.dob || ''} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input value={user?.phone} disabled />
                  </div>
                </div>
              </div>

              {/* Exam Center Selection */}
              <div className="space-y-2">
                <Label htmlFor="center">Preferred Exam Center *</Label>
                <Select
                  value={formData.center}
                  onValueChange={(value) => setFormData({ ...formData, center: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select exam center" />
                  </SelectTrigger>
                  <SelectContent>
                    {exam.centers.map((center) => (
                      <SelectItem key={center} value={center}>
                        {center}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Academic Details */}
              <div className="space-y-2">
                <Label htmlFor="academicDetails">Academic Details *</Label>
                <Textarea
                  id="academicDetails"
                  placeholder="Enter your educational qualifications (e.g., 12th - 85%, B.Tech Computer Science - 8.5 GPA)"
                  value={formData.academicDetails}
                  onChange={(e) => setFormData({ ...formData, academicDetails: e.target.value })}
                  required
                  rows={4}
                />
              </div>

              {/* Document Verification */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Document Verification</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Photo:</span>
                    <span className={user?.profile?.photo ? 'text-green-600' : 'text-red-600'}>
                      {user?.profile?.photo ? '✓ Uploaded' : '✗ Missing'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Signature:</span>
                    <span className={user?.profile?.signature ? 'text-green-600' : 'text-red-600'}>
                      {user?.profile?.signature ? '✓ Uploaded' : '✗ Missing'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">ID Proof:</span>
                    <span className={user?.profile?.idProof ? 'text-green-600' : 'text-red-600'}>
                      {user?.profile?.idProof ? '✓ Uploaded' : '✗ Missing'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Declaration */}
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Declaration:</strong> I hereby declare that all the information provided
                  above is true and correct to the best of my knowledge. I understand that any
                  false information may lead to cancellation of my application.
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <Button type="button" variant="outline" onClick={() => navigate('/exams')}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isProfileIncomplete}>
                  Proceed to Payment
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
