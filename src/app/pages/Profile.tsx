import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { ArrowLeft, Upload, Save } from 'lucide-react';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    dob: user?.profile?.dob || '',
    address: user?.profile?.address || '',
    photo: user?.profile?.photo || '',
    signature: user?.profile?.signature || '',
    idProof: user?.profile?.idProof || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    toast.success('Profile updated successfully!');
  };

  const handleFileUpload = (field: string) => {
    // Simulate file upload
    const fileName = `${field}_${Date.now()}.jpg`;
    setFormData({ ...formData, [field]: fileName });
    toast.success(`${field} uploaded successfully (simulated)`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold ml-4">My Profile</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              Complete your profile to apply for exams. All fields are required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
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
                  <Label>Phone Number</Label>
                  <Input value={user?.phone} disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={formData.dob}
                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  placeholder="Enter your complete address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                  rows={3}
                />
              </div>

              {/* Document Uploads */}
              <div className="space-y-4">
                <h3 className="font-semibold">Upload Documents</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Photo</Label>
                    <div className="border-2 border-dashed rounded-lg p-4 text-center">
                      {formData.photo ? (
                        <div>
                          <p className="text-sm text-green-600 mb-2">✓ Uploaded</p>
                          <p className="text-xs text-gray-600 truncate">{formData.photo}</p>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-xs text-gray-600">JPG, PNG (max 2MB)</p>
                        </div>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-2"
                        onClick={() => handleFileUpload('photo')}
                      >
                        {formData.photo ? 'Change' : 'Upload'}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Signature</Label>
                    <div className="border-2 border-dashed rounded-lg p-4 text-center">
                      {formData.signature ? (
                        <div>
                          <p className="text-sm text-green-600 mb-2">✓ Uploaded</p>
                          <p className="text-xs text-gray-600 truncate">{formData.signature}</p>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-xs text-gray-600">JPG, PNG (max 1MB)</p>
                        </div>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-2"
                        onClick={() => handleFileUpload('signature')}
                      >
                        {formData.signature ? 'Change' : 'Upload'}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>ID Proof</Label>
                    <div className="border-2 border-dashed rounded-lg p-4 text-center">
                      {formData.idProof ? (
                        <div>
                          <p className="text-sm text-green-600 mb-2">✓ Uploaded</p>
                          <p className="text-xs text-gray-600 truncate">{formData.idProof}</p>
                        </div>
                      ) : (
                        <div>
                          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-xs text-gray-600">PDF, JPG (max 5MB)</p>
                        </div>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-2"
                        onClick={() => handleFileUpload('idProof')}
                      >
                        {formData.idProof ? 'Change' : 'Upload'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <Button type="button" variant="outline" onClick={() => navigate('/dashboard')}>
                  Cancel
                </Button>
                <Button type="submit">
                  <Save className="mr-2 h-4 w-4" />
                  Save Profile
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
