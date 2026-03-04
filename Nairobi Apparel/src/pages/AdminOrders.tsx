// src/pages/AdminOrders.tsx
import  { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '../components/ui/select';
import { Eye, Edit, PackageCheck, XCircle, Printer } from 'lucide-react'; // ← add lucide-react icons

// Mock order type — adjust to match your backend
interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  itemsCount: number;
}

const mockOrders: Order[] = [
  { id: '1', orderNumber: 'ORD-001', customerName: 'John Doe', total: 4500, status: 'pending', date: '2025-03-01', itemsCount: 3 },
  { id: '2', orderNumber: 'ORD-002', customerName: 'Jane Smith', total: 12000, status: 'shipped', date: '2025-02-28', itemsCount: 5 },
  // ...
];

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // TODO: Replace with real API fetch
    setOrders(mockOrders);
  }, []);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':    return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'processing': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'shipped':    return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'delivered':  return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':  return 'bg-red-100 text-red-800 border-red-300';
      default:           return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Orders</h1>
        <div className="flex gap-4">
          <Input
            placeholder="Search by order # or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order #</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total (KSh)</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-10 text-gray-500">
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order) => (
                <TableRow key={order.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{order.itemsCount}</TableCell>
                  <TableCell>{order.total.toLocaleString()}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={`px-3 py-1 ${getStatusColor(order.status)}`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-1.5">
                    {/* View Details */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      title="View order details"
                      onClick={() => console.log('View order:', order.id)} // ← replace with real handler
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

                    {/* Update Status */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      title="Update status"
                      onClick={() => console.log('Update status for:', order.id)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>

                    {/* Mark as Delivered */}
                    {order.status !== 'delivered' && order.status !== 'cancelled' && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                        title="Mark as delivered"
                        onClick={() => console.log('Mark delivered:', order.id)}
                      >
                        <PackageCheck className="h-4 w-4" />
                      </Button>
                    )}

                    {/* Cancel Order */}
                    {order.status !== 'cancelled' && order.status !== 'delivered' && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        title="Cancel order"
                        onClick={() => console.log('Cancel:', order.id)}
                      >
                        <XCircle className="h-4 w-4" />
                      </Button>
                    )}

                    {/* Print / Download Invoice */}
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      title="Print invoice"
                      onClick={() => console.log('Print invoice:', order.id)}
                    >
                      <Printer className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AdminOrders;