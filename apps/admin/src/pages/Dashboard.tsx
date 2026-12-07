import { Users, ShoppingBag, DollarSign, TrendingUp, Clock, AlertCircle, Utensils, Star } from 'lucide-react';
import { format } from 'date-fns';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

const stats = [
  { name: 'Total Orders', value: '1,234', change: '+12.5%', icon: ShoppingBag, color: 'primary' },
  { name: 'Revenue', value: '$28,450', change: '+8.2%', icon: DollarSign, color: 'accent' },
  { name: 'Active Customers', value: '567', change: '+5.1%', icon: Users, color: 'secondary' },
  { name: 'Avg. Rating', value: '4.8', change: '+0.2', icon: Star, color: 'warning' },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'John Smith', items: 3, total: 45.99, status: 'delivered', time: '2 min ago' },
  { id: 'ORD-002', customer: 'Sarah Johnson', items: 2, total: 32.50, status: 'out_for_delivery', time: '15 min ago' },
  { id: 'ORD-003', customer: 'Mike Wilson', items: 4, total: 67.80, status: 'preparing', time: '1 hour ago' },
  { id: 'ORD-004', customer: 'Emily Davis', items: 1, total: 18.99, status: 'confirmed', time: '2 hours ago' },
  { id: 'ORD-005', customer: 'David Brown', items: 2, total: 24.99, status: 'pending', time: '3 hours ago' },
];

const revenueData = [
  { date: 'Jan', revenue: 12000, orders: 120 },
  { date: 'Feb', revenue: 15000, orders: 145 },
  { date: 'Mar', revenue: 18000, orders: 180 },
  { date: 'Apr', revenue: 22000, orders: 210 },
  { date: 'May', revenue: 25000, orders: 240 },
  { date: 'Jun', revenue: 28000, orders: 265 },
];

const topItems = [
  { name: 'Margherita Pizza', orders: 156, revenue: 2960.44 },
  { name: 'Wagyu Burger', orders: 89, revenue: 2224.11 },
  { name: 'Salmon Sashimi', orders: 67, revenue: 1540.33 },
  { name: 'Caesar Salad', orders: 134, revenue: 1740.66 },
  { name: 'Tiramisu', orders: 98, revenue: 881.02 },
];

const statusConfig = {
  pending: { label: 'Pending', className: 'badge-warning' },
  confirmed: { label: 'Confirmed', className: 'badge-info' },
  preparing: { label: 'Preparing', className: 'badge-primary' },
  ready: { label: 'Ready', className: 'badge-secondary' },
  out_for_delivery: { label: 'Out for Delivery', className: 'badge-info' },
  delivered: { label: 'Delivered', className: 'badge-success' },
  cancelled: { label: 'Cancelled', className: 'badge-danger' },
};

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-500">Welcome back! Here's what's happening with your restaurant.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 text-sm font-medium bg-green-50 text-green-700 rounded-full flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            Restaurant Open
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            primary: 'bg-primary-500',
            accent: 'bg-accent-500',
            secondary: 'bg-secondary-500',
            warning: 'bg-yellow-500',
          };
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500">{stat.name}</p>
                  <p className="text-2xl font-bold text-neutral-900 mt-1">{stat.value}</p>
                  <p className="text-sm font-medium text-green-600 mt-1">{stat.change} vs last month</p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${colorClasses[stat.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-neutral-900">Revenue Overview</h2>
            <select className="input w-auto py-1.5 text-sm">
              <option>Last 6 months</option>
              <option>Last 30 days</option>
              <option>Last 7 days</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ed781e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ed781e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} />
                <XAxis dataKey="date" stroke="#737373" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#737373" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#ed781e"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-neutral-900">Orders Trend</h2>
            <select className="input w-auto py-1.5 text-sm">
              <option>Last 6 months</option>
              <option>Last 30 days</option>
              <option>Last 7 days</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} />
                <XAxis dataKey="date" stroke="#737373" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#737373" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px' }}
                  formatter={(value: number) => [`${value}`, 'Orders']}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders & Top Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="card">
          <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">Recent Orders</h2>
            <a href="/orders" className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm font-medium text-neutral-500 border-b border-neutral-200">
                  <th className="pb-3 px-6">Order ID</th>
                  <th className="pb-3 px-6">Customer</th>
                  <th className="pb-3 px-6">Items</th>
                  <th className="pb-3 px-6">Total</th>
                  <th className="pb-3 px-6">Status</th>
                  <th className="pb-3 px-6">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {recentOrders.map((order) => {
                  const status = statusConfig[order.status as keyof typeof statusConfig];
                  return (
                    <tr key={order.id} className="hover:bg-neutral-50">
                      <td className="py-4 px-6 text-sm font-medium text-neutral-900">{order.id}</td>
                      <td className="py-4 px-6 text-sm text-neutral-600">{order.customer}</td>
                      <td className="py-4 px-6 text-sm text-neutral-600">{order.items}</td>
                      <td className="py-4 px-6 text-sm font-medium text-neutral-900">${order.total.toFixed(2)}</td>
                      <td className="py-4 px-6">
                        <span className={status.className}>{status.label}</span>
                      </td>
                      <td className="py-4 px-6 text-sm text-neutral-500">{order.time}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="card">
          <div className="p-6 border-b border-neutral-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900">Top Selling Items</h2>
            <a href="/menu" className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</a>
          </div>
          <div className="divide-y divide-neutral-200">
            {topItems.map((item, index) => (
              <div key={item.name} className="p-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-bold text-primary-600">{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-neutral-900 truncate">{item.name}</p>
                  <p className="text-sm text-neutral-500">{item.orders} orders • ${item.revenue.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-neutral-900">${item.revenue.toFixed(2)}</p>
                  <p className="text-sm text-neutral-500">{item.orders} sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}