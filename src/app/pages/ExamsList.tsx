import { useState } from 'react';
import { useNavigate } from 'react-router';
import { examsList } from '../data/exams';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Search, Calendar, MapPin, IndianRupee, GraduationCap } from 'lucide-react';

export default function ExamsList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExams = examsList.filter((exam) =>
    exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exam.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold ml-4">Available Exams</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search exams by name or description..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Exams Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredExams.map((exam) => (
            <Card key={exam.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{exam.name}</CardTitle>
                    <CardDescription className="mt-2">{exam.description}</CardDescription>
                  </div>
                  <Badge variant={exam.status === 'open' ? 'default' : 'secondary'}>
                    {exam.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="text-gray-600">Exam Date</p>
                      <p className="font-medium">{new Date(exam.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <IndianRupee className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="text-gray-600">Fee</p>
                      <p className="font-medium">₹{exam.fee}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-2 text-sm">
                  <GraduationCap className="h-4 w-4 text-gray-500 mt-1" />
                  <div>
                    <p className="text-gray-600">Eligibility</p>
                    <p className="font-medium">{exam.eligibility}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-gray-500 mt-1" />
                  <div>
                    <p className="text-gray-600">Centers Available</p>
                    <p className="font-medium">{exam.centers.length} locations</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-600">
                      Deadline: {new Date(exam.registrationDeadline).toLocaleDateString()}
                    </p>
                    <Button
                      onClick={() => navigate(`/apply/${exam.id}`)}
                      disabled={exam.status === 'closed'}
                    >
                      {exam.status === 'open' ? 'Apply Now' : 'Closed'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredExams.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No exams found matching your search.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
