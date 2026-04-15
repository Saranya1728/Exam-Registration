import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Plus, Edit, Trash2, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface Exam {
  id: string;
  name: string;
  code: string;
  description: string;
  date: string;
  lastDate: string;
  fee: number;
  eligibility: string;
  status: 'active' | 'inactive' | 'completed';
  totalSeats: number;
  registeredCount: number;
}

export function ExamsTable() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);

  const [formData, setFormData] = useState<Partial<Exam>>({
    name: '',
    code: '',
    description: '',
    date: '',
    lastDate: '',
    fee: 0,
    eligibility: '',
    status: 'active',
    totalSeats: 0,
    registeredCount: 0
  });

  // Mock data - replace with Supabase query
  const [exams, setExams] = useState<Exam[]>([
    {
      id: '1',
      name: 'JEE Main 2026',
      code: 'JEE-MAIN-2026',
      description: 'Joint Entrance Examination for engineering admissions',
      date: '2026-05-15',
      lastDate: '2026-04-30',
      fee: 1000,
      eligibility: '12th Pass with Physics, Chemistry, Mathematics',
      status: 'active',
      totalSeats: 50000,
      registeredCount: 35420
    },
    {
      id: '2',
      name: 'NEET 2026',
      code: 'NEET-2026',
      description: 'National Eligibility cum Entrance Test for medical admissions',
      date: '2026-06-20',
      lastDate: '2026-05-31',
      fee: 1500,
      eligibility: '12th Pass with Physics, Chemistry, Biology',
      status: 'active',
      totalSeats: 80000,
      registeredCount: 62340
    },
    {
      id: '3',
      name: 'GATE 2026',
      code: 'GATE-2026',
      description: 'Graduate Aptitude Test in Engineering',
      date: '2026-07-10',
      lastDate: '2026-06-15',
      fee: 1200,
      eligibility: 'B.Tech/B.E. degree or final year student',
      status: 'active',
      totalSeats: 100000,
      registeredCount: 45670
    },
    {
      id: '4',
      name: 'CAT 2026',
      code: 'CAT-2026',
      description: 'Common Admission Test for MBA programs',
      date: '2026-08-25',
      lastDate: '2026-08-10',
      fee: 2000,
      eligibility: 'Bachelor\'s degree with 50% marks',
      status: 'active',
      totalSeats: 200000,
      registeredCount: 98760
    },
    {
      id: '5',
      name: 'JEE Advanced 2025',
      code: 'JEE-ADV-2025',
      description: 'Advanced level examination for IIT admissions',
      date: '2025-06-05',
      lastDate: '2025-05-20',
      fee: 1500,
      eligibility: 'Qualified JEE Main candidates',
      status: 'completed',
      totalSeats: 15000,
      registeredCount: 15000
    }
  ]);

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      description: '',
      date: '',
      lastDate: '',
      fee: 0,
      eligibility: '',
      status: 'active',
      totalSeats: 0,
      registeredCount: 0
    });
  };

  const handleAdd = () => {
    if (!formData.name || !formData.code || !formData.date) {
      toast.error('Please fill all required fields');
      return;
    }

    const newExam: Exam = {
      id: Date.now().toString(),
      name: formData.name!,
      code: formData.code!,
      description: formData.description || '',
      date: formData.date!,
      lastDate: formData.lastDate || '',
      fee: formData.fee || 0,
      eligibility: formData.eligibility || '',
      status: formData.status as Exam['status'] || 'active',
      totalSeats: formData.totalSeats || 0,
      registeredCount: 0
    };

    setExams([...exams, newExam]);
    toast.success('Exam added successfully');
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEdit = () => {
    if (!selectedExam || !formData.name || !formData.code || !formData.date) {
      toast.error('Please fill all required fields');
      return;
    }

    setExams(exams.map(exam =>
      exam.id === selectedExam.id
        ? { ...exam, ...formData as Exam }
        : exam
    ));

    toast.success('Exam updated successfully');
    setIsEditDialogOpen(false);
    setSelectedExam(null);
    resetForm();
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      setExams(exams.filter(exam => exam.id !== id));
      toast.success('Exam deleted successfully');
    }
  };

  const openEditDialog = (exam: Exam) => {
    setSelectedExam(exam);
    setFormData(exam);
    setIsEditDialogOpen(true);
  };

  const getStatusBadge = (status: Exam['status']) => {
    const variants: Record<string, 'default' | 'secondary' | 'outline'> = {
      active: 'default',
      inactive: 'secondary',
      completed: 'outline'
    };
    return <Badge variant={variants[status]}>{status.toUpperCase()}</Badge>;
  };

  const ExamForm = () => (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Exam Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., JEE Main 2026"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="code">Exam Code *</Label>
          <Input
            id="code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            placeholder="e.g., JEE-MAIN-2026"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Enter exam description"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Exam Date *</Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastDate">Last Registration Date</Label>
          <Input
            id="lastDate"
            type="date"
            value={formData.lastDate}
            onChange={(e) => setFormData({ ...formData, lastDate: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fee">Exam Fee (₹)</Label>
          <Input
            id="fee"
            type="number"
            value={formData.fee}
            onChange={(e) => setFormData({ ...formData, fee: Number(e.target.value) })}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="totalSeats">Total Seats</Label>
          <Input
            id="totalSeats"
            type="number"
            value={formData.totalSeats}
            onChange={(e) => setFormData({ ...formData, totalSeats: Number(e.target.value) })}
            placeholder="0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="eligibility">Eligibility Criteria</Label>
        <Textarea
          id="eligibility"
          value={formData.eligibility}
          onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
          placeholder="Enter eligibility requirements"
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <select
          id="status"
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as Exam['status'] })}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Exam Management</CardTitle>
            <CardDescription>Create, update, and manage exam courses</CardDescription>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="mr-2 h-4 w-4" />
                Add New Exam
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Exam</DialogTitle>
                <DialogDescription>Create a new exam course in the system</DialogDescription>
              </DialogHeader>
              <ExamForm />
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAdd}>Add Exam</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Exam Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Exam Date</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Registrations</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exams.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    No exams found. Add a new exam to get started.
                  </TableCell>
                </TableRow>
              ) : (
                exams.map((exam) => (
                  <TableRow key={exam.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{exam.name}</p>
                        <p className="text-xs text-gray-500 line-clamp-1">{exam.description}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{exam.code}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        {exam.date}
                      </div>
                    </TableCell>
                    <TableCell>₹{exam.fee}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{exam.registeredCount.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">
                          of {exam.totalSeats.toLocaleString()} seats
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(exam.status)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditDialog(exam)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(exam.id, exam.name)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Exam</DialogTitle>
              <DialogDescription>Update exam course details</DialogDescription>
            </DialogHeader>
            <ExamForm />
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setIsEditDialogOpen(false);
                setSelectedExam(null);
                resetForm();
              }}>
                Cancel
              </Button>
              <Button onClick={handleEdit}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="mt-4 text-sm text-gray-600">
          Total Exams: {exams.length} | Active: {exams.filter(e => e.status === 'active').length}
        </div>
      </CardContent>
    </Card>
  );
}
