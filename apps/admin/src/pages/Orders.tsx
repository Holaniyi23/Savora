import { useState } from 'react';
import { Search, Filter, MoreVertical, Edit, Trash2, Eye, Truck, CheckCircle, XCircle, Clock, Package } from 'lucide-react';

const mockOrders = [
  { id: 'ORD-001', customer: 'John Smith', email: 'john@example.com', phone: '+1 555-0101', items: 3, total: 45.99, status: 'delivered', payment: 'Card', address: '123 Main St, NYC', time: '2024-01-15 12:30' },
  { id: 'ORD-002', customer: 'Sarah Johnson', email: 'sarah@example.com', phone: '+1 555-0102', items: 2, total: 32.50, status: 'out_for_delivery', payment: 'Wallet', address: '456 Oak Ave, NYC', time: '2024-01-15 13:15' },
  { id: 'ORD-003', customer: 'Mike Wilson', email: 'mike@example.com', phone: '+1 555-0103', items: 4, total: 67.80, status: 'preparing', payment: 'Cash', address: '789 Elm St, NYC', time: '2024-01-15 14:00' },
  { id: 'ORD-004', customer: 'Emily Davis', email: 'emily@example.com', phone: '+1 555-0104', items: 1, total: 18.99, status: 'confirmed', payment: 'Card', address: '321 Pine Rd, NYC', time: '2024-01-15 14:45' },
  { id: 'ORD-005', customer: 'David Brown', email: 'david@example.com', phone: '+1 555-0105', items: 2, total: 24.99, status: 'pending', payment: 'Card', address: '654 Maple Dr, NYC', time: '2024-01-15 15:30' },
  { id: 'ORD-006', customer: 'Lisa Anderson', email: 'lisa@example.com', phone: '+1 555-0106', items: 3, total: 52.75, status: 'ready', payment: 'Wallet', address: '987 Cedar Ln, NYC', time: '2024-01-15 16:00' },
  { id: 'ORD-007', customer: 'James Taylor', email: 'james@example.com', phone: '+1 555-0107', items: 2, total: 38.99, status: 'cancelled', payment: 'Card', address: '147 Birch Blvd, NYC', time: '2024-01-15 16:45' },
  { id: 'ORD-008', customer: 'Maria Garcia', email: 'maria@example.com', phone: '+1 555-0108', items: 5, total: 89.50, status: 'delivered', payment: 'Cash', address: '258 Spruce Ct, NYC', time: '2024-01-15 17:30' },
];

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'preparing', label: 'Preparing' },
  { value: 'ready', label: 'Ready' },
  { value: 'out_for_delivery', label: 'Out for Delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const statusConfig = {
  pending: { label: 'Pending', className: 'badge-warning', icon: Clock },
  confirmed: { label: 'Confirmed', className: 'badge-info', icon: CheckCircle },
  preparing: { label: 'Preparing', className: 'badge-primary', icon: Package },
  ready: { label: 'Ready', className: 'badge-secondary', icon: CheckCircle },
  out_for_delivery: { label: 'Out for Delivery', className: 'badge-info', icon: Truck },
  delivered: { label: 'Delivered', className: 'badge-success', icon: CheckCircle },
  cancelled: { label: 'Cancelled', className: 'badge-danger', icon: XCircle },
};

const nextStatusMap: Record<string, string> = {
  pending: 'confirmed',
  confirmed: 'preparing',
  preparing: 'ready',
  ready: 'out_for_delivery',
  out_for_delivery: 'delivered',
};

export default function Orders() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null);

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    // In real app, call API to update status
    console.log(`Updating order ${orderId} to ${newStatus}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Orders</h1>
          <p className="text-neutral-500">Manage and track all customer orders</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input w-auto"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search orders by ID, customer, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-10"
        />
      </div>

      {/* Orders Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm font-medium text-neutral-500 border-b border-neutral-200 bg-neutral-50">
                <th className="pb-3 px-6">Order ID</th>
                <th className="pb-3 px-6">Customer</th>
                <th className="pb-3 px-6">Items</th>
                <th className="pb-3 px-6">Total</th>
                <th className="pb-3 px-6">Payment</th>
                <th className="pb-3 px-6">Status</th>
                <th className="pb-3 px-6">Time</th>
                <th className="pb-3 px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filteredOrders.map((order) => {
                const status = statusConfig[order.status as keyof typeof statusConfig];
                const StatusIcon = status.icon;
                const nextStatus = nextStatusMap[order.status];
                return (
                  <tr key={order.id} className="hover:bg-neutral-50">
                    <td className="py-4 px-6">
                      <span className="font-mono text-sm font-medium text-neutral-900">{order.id}</span>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-medium text-neutral-900">{order.customer}</p>
                        <p className="text-sm text-neutral-500">{order.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-neutral-600">{order.items}</td>
                    <td className="py-4 px-6 text-sm font-medium text-neutral-900">${order.total.toFixed(2)}</td>
                    <td className="py-4 px-6 text-sm text-neutral-600">{order.payment}</td>
                    <td className="py-4 px-6">
                      <span className={`${status.className} flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {status.label}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-neutral-500">{order.time}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-600"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {nextStatus && (
                          <button
                            onClick={() => handleStatusUpdate(order.id, nextStatus)}
                            className="p-2 rounded-lg hover:bg-primary-50 text-primary-600"
                            title={`Mark as ${statusConfig[nextStatus as keyof typeof statusConfig]?.label}`}
                          >
                            <Truck className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="p-12 text-center">
            <Package className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
            <p className="text-neutral-500">No orders found matching your criteria</p>
          </div>
        )}

        {/* Pagination */}
        <div className="p-4 border-t border-neutral-200 flex items-center justify-between">
          <p className="text-sm text-neutral-500">
            Showing {filteredOrders.length} of {mockOrders.length} orders
          </p>
          <div className="flex items-center gap-2">
            <button className="btn-secondary text-sm px-3 py-1.5" disabled>Previous</button>
            <button className="btn-primary text-sm px-3 py-1.5" disabled>Next</button>
          </div>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-neutral-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg font-semibold text-neutral-900">Order Details: {selectedOrder.id}</h2>
              <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-lg hover:bg-neutral-100">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-neutral-500">Customer</p>
                  <p className="font-medium text-neutral-900">{selectedOrder.customer}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Email</p>
                  <p className="font-medium text-neutral-900">{selectedOrder.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Phone</p>
                  <p className="font-medium text-neutral-900">{selectedOrder.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">Payment</p>
                  <p className="font-medium text-neutral-900">{selectedOrder.payment}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-500">Delivery Address</p>
                <p className="font-medium text-neutral-900">{selectedOrder.address}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-500">Status</p>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => handleStatusUpdate(selectedOrder.id, e.target.value)}
                  className="input w-auto mt-1"
                >
                  {Object.entries(statusConfig).map(([key, config]) => (
                    <option key={key} value={key}>{config.label}</option>
                  ))}
                </select>
              </div>
              <div className="border-t border-neutral-200 pt-4">
                <p className="text-sm font-medium text-neutral-500">Order Total: <span className="text-neutral-900">${selectedOrder.total.toFixed(2)}</span></p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}