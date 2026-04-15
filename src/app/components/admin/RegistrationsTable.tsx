import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Search, Eye, Trash2, Download, Filter } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface Registration {
  id: string;
  applicationNo: string;
  name: string;
  email: string;
  phone: string;
  exam: string;
  examDate: string;
  center: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  paymentStatus: 'pending' | 'completed' | 'failed';
  amount: number;
  registeredDate: string;
  dob: string;
  address: string;
  qualification: string;
}

export function RegistrationsTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);

  // Mock data - replace with Supabase query
  const [registrations, setRegistrations] = useState<Registration[]>([
    {
      id: '1',
      applicationNo: 'EX2026001',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+91 98765 43210',
      exam: 'JEE Main 2026',
      examDate: '2026-05-15',
      center: 'Mumbai Center',
      status: 'approved',
      paymentStatus: 'completed',
      amount: 1000,
      registeredDate: '2026-03-15',
      dob: '2008-05-20',
      address: '123 Main St, Mumbai, Maharashtra',
      qualification: '12th Grade - Science'
    },
    {
      id: '2',
      applicationNo: 'EX2026002',
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+91 87654 32109',
      exam: 'NEET 2026',
      examDate: '2026-06-20',
      center: 'Delhi Center',
      status: 'pending',
      paymentStatus: 'completed',
      amount: 1500,
      registeredDate: '2026-03-16',
      dob: '2007-08-15',
      address: '456 Park Ave, Delhi',
      qualification: '12th Grade - Biology'
    },
    {
      id: '3',
      applicationNo: 'EX2026003',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+91 76543 21098',
      exam: 'GATE 2026',
      examDate: '2026-07-10',
      center: 'Bangalore Center',
      status: 'approved',
      paymentStatus: 'completed',
      amount: 1200,
      registeredDate: '2026-03-17',
      dob: '2004-03-10',
      address: '789 Tech Park, Bangalore',
      qualification: 'B.Tech - Computer Science'
    },
    {
      id: '4',
      applicationNo: 'EX2026004',
      name: 'Sarah Williams',
      email: 'sarah@example.com',
      phone: '+91 65432 10987',
      exam: 'CAT 2026',
      examDate: '2026-08-25',
      center: 'Chennai Center',
      status: 'rejected',
      paymentStatus: 'completed',
      amount: 2000,
      registeredDate: '2026-03-18',
      dob: '2003-11-05',
      address: '321 Business District, Chennai',
      qualification: 'B.Com - Commerce'
    },
    {
      id: '5',
      applicationNo: 'EX2026005',
      name: 'David Brown',
      email: 'david@example.com',
      phone: '+91 54321 09876',
      exam: 'JEE Advanced 2026',
      examDate: '2026-06-05',
      center: 'Pune Center',
      status: 'pending',
      paymentStatus: 'pending',
      amount: 1500,
      registeredDate: '2026-03-20',
      dob: '2008-01-25',
      address: '654 University Road, Pune',
      qualification: '12th Grade - Science'
    }
  ]);

  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch =
      reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.applicationNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || reg.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete registration for ${name}?`)) {
      setRegistrations(registrations.filter(reg => reg.id !== id));
      toast.success('Registration deleted successfully');
    }
  };

  const handleUpdateStatus = (id: string, newStatus: Registration['status']) => {
    setRegistrations(registrations.map(reg =>
      reg.id === id ? { ...reg, status: newStatus } : reg
    ));
    toast.success(`Status updated to ${newStatus}`);
  };

  const handleExportData = () => {
    toast.success('Exporting registration data...');
    // Implement CSV/Excel export
  };

  const getStatusBadge = (status: Registration['status']) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      pending: 'secondary',
      approved: 'default',
      rejected: 'destructive',
      completed: 'outline'
    };
    return <Badge variant={variants[status]}>{status.toUpperCase()}</Badge>;
  };

  const getPaymentBadge = (status: Registration['paymentStatus']) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800'
    };
    return (
      <span className={`inline-block px-2 py-1 text-xs rounded-full ${colors[status]}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Registration Management</CardTitle>
            <CardDescription>View, edit, and manage all exam registrations</CardDescription>
          </div>
          <Button onClick={handleExportData}>
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name, email, or application number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>App No.</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Exam</TableHead>
                <TableHead>Center</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRegistrations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    No registrations found
                  </TableCell>
                </TableRow>
              ) : (
                filteredRegistrations.map((reg) => (
                  <TableRow key={reg.id}>
                    <TableCell className="font-medium">{reg.applicationNo}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{reg.name}</p>
                        <p className="text-xs text-gray-500">{reg.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{reg.exam}</p>
                        <p className="text-xs text-gray-500">{reg.examDate}</p>
                      </div>
                    </TableCell>
                    <TableCell>{reg.center}</TableCell>
                    <TableCell>{getStatusBadge(reg.status)}</TableCell>
                    <TableCell>{getPaymentBadge(reg.paymentStatus)}</TableCell>
                    <TableCell>₹{reg.amount}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedRegistration(reg)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Registration Details</DialogTitle>
                              <DialogDescription>
                                Application No: {reg.applicationNo}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedRegistration && (
                              <div className="grid gap-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Full Name</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.name}</p>
                                  </div>
                                  <div>
                                    <Label>Date of Birth</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.dob}</p>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Email</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.email}</p>
                                  </div>
                                  <div>
                                    <Label>Phone</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.phone}</p>
                                  </div>
                                </div>

                                <div>
                                  <Label>Address</Label>
                                  <p className="text-sm mt-1">{selectedRegistration.address}</p>
                                </div>

                                <div>
                                  <Label>Qualification</Label>
                                  <p className="text-sm mt-1">{selectedRegistration.qualification}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Exam</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.exam}</p>
                                  </div>
                                  <div>
                                    <Label>Exam Date</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.examDate}</p>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Exam Center</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.center}</p>
                                  </div>
                                  <div>
                                    <Label>Registration Date</Label>
                                    <p className="text-sm mt-1">{selectedRegistration.registeredDate}</p>
                                  </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                  <div>
                                    <Label>Status</Label>
                                    <div className="mt-1">{getStatusBadge(selectedRegistration.status)}</div>
                                  </div>
                                  <div>
                                    <Label>Payment Status</Label>
                                    <div className="mt-1">{getPaymentBadge(selectedRegistration.paymentStatus)}</div>
                                  </div>
                                  <div>
                                    <Label>Amount</Label>
                                    <p className="text-sm mt-1">₹{selectedRegistration.amount}</p>
                                  </div>
                                </div>

                                <div className="flex gap-2 pt-4 border-t">
                                  <Select
                                    value={selectedRegistration.status}
                                    onValueChange={(value) => handleUpdateStatus(selectedRegistration.id, value as Registration['status'])}
                                  >
                                    <SelectTrigger className="flex-1">
                                      <SelectValue placeholder="Update Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pending</SelectItem>
                                      <SelectItem value="approved">Approved</SelectItem>
                                      <SelectItem value="rejected">Rejected</SelectItem>
                                      <SelectItem value="completed">Completed</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <Button variant="outline">Download Documents</Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(reg.id, reg.name)}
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

        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredRegistrations.length} of {registrations.length} registrations
        </div>
      </CardContent>
    </Card>
  );
}
