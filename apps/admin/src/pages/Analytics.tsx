import { useState } from 'react';
import { Calendar, Download, TrendingUp, TrendingDown, Users, DollarSign, ShoppingBag, Star, Clock, MapPin, Package } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format, subDays, startOfDay } from 'date-fns';

const COLORS = ['#ed781e', '#22c55e', '#3b82f6', '#fbbf24', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

const revenueData = Array.from({ length: 30 }, (_, i) => {
  const date = subDays(new Date(), 29 - i);
  return {
    date: format(date, 'MMM d'),
    fullDate: format(date, 'yyyy-MM-dd'),
    revenue: Math.floor(Math.random() * 2000) + 1500,
    orders: Math.floor(Math.random() * 30) + 15,
    customers: Math.floor(Math.random() * 20) + 10,
  };
});

const categoryData = [
  { name: 'Pizza', value: 35, revenue: 12500 },
  { name: 'Pasta', value: 25, revenue: 8200 },
  { name: 'Burgers', value: 20, revenue: 7800 },
  { name: 'Salads', value: 12, revenue: 3100 },
  { name: 'Desserts', value: 8, revenue: 2200 },
];

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  orders: i < 11 ? Math.floor(Math.random() * 5) : i < 14 ? Math.floor(Math.random() * 20) + 10 : i < 18 ? Math.floor(Math.random() * 15) + 5 : i < 22 ? Math.floor(Math.random() * 25) + 15 : Math.floor(Math.random() * 10),
}));

const topLocations = [
  { area: 'Downtown', orders: 156, revenue: 4200, avgDelivery: 22 },
  { area: 'Midtown', orders: 134, revenue: 3800, avgDelivery: 18 },
  { area: 'Brooklyn', orders: 98, revenue: 2600, avgDelivery: 28 },
  { area: 'Queens', orders: 87, revenue: 2100, avgDelivery: 32 },
  { area: 'Upper East', orders: 76, revenue: 2400, avgDelivery: 25 },
];

const kpiData = [
  { label: 'Total Revenue', value: '$28,450', change: '+12.5%', icon: DollarSign, color: 'accent', trend: 'up' },
  { label: 'Total Orders', value: '1,234', change: '+8.2%', icon: ShoppingBag, color: 'primary', trend: 'up' },
  { label: 'Avg Order Value', value: '$23.05', change: '+3.1%', icon: DollarSign, color: 'secondary', trend: 'up' },
  { label: 'New Customers', value: '89', change: '+15.3%', icon: Users, color: 'primary', trend: 'up' },
  { label: 'Avg Rating', value: '4.8', change: '+0.2', icon: Star, color: 'warning', trend: 'up' },
  { label: 'Avg Delivery', value: '24 min', change: '-2 min', icon: Clock, color: 'accent', trend: 'down' },
];

export default function Analytics() {
  const [dateRange, setDateRange] = useState('30d');
  const [activeTab, setActiveTab] = useState<'overview' | 'sales' | 'customers' | 'operations'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'sales', label: 'Sales', icon: DollarSign },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'operations', label: 'Operations', icon: Package },
  ];

  const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = revenueData.reduce((sum, d) => sum + d.orders, 0);
  const avgOrderValue = totalRevenue / totalOrders;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Analytics</h1>
          <p className="text-neutral-500">Track your restaurant's performance and growth</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input w-auto"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="btn-secondary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const colorClasses = {
            primary: 'bg-primary-500',
            accent: 'bg-accent-500',
            secondary: 'bg-secondary-500',
            warning: 'bg-yellow-500',
          };
          return (
            <div key={index} className="card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500">{kpi.label}</p>
                  <p className="text-2xl font-bold text-neutral-900 mt-1">{kpi.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {kpi.trend === 'up' ? <TrendingUp className="w-4 h-4 text-green-600" /> : <TrendingDown className="w-4 h-4 text-red-600" />}
                    <span className={`text-sm font-medium ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>{kpi.change}</span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-xl ${colorClasses[kpi.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Revenue & Orders Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-neutral-900 mb-6">Revenue Trend</h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ed781e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ed781e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} />
                    <XAxis dataKey="date" stroke="#737373" fontSize={11} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                    <YAxis stroke="#737373" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px' }} formatter={(v: number) => [`$${v.toLocaleString()}`, 'Revenue']} />
                    <Line type="monotone" dataKey="revenue" stroke="#ed781e" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                    <Area type="monotone" dataKey="revenue" stroke="#ed781e" fillOpacity={1} fill="url(#colorRevenue)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-neutral-900 mb-6">Orders by Hour</h2>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} />
                    <XAxis dataKey="hour" stroke="#737373" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#737373" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px' }} />
                    <Bar dataKey="orders" fill="#ed781e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Category Distribution & Top Locations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-neutral-900 mb-6">Orders by Category</h2>
              <div className="h-80 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      nameKey="name"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {categoryData.map((_, i) => (
                        <Cell key={`cell-${i}`} fill={COLORS[i]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => [`${v}%`, 'Share']} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px' }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-semibold text-neutral-900 mb-6">Top Delivery Areas</h2>
              <div className="space-y-4">
                {topLocations.map((loc, i) => (
                  <div key={loc.area} className="flex items-center gap-4 p-3 rounded-lg hover:bg-neutral-50">
                    <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center font-bold text-primary-600">{i + 1}</div>
                    <div className="flex-1">
                      <p className="font-medium text-neutral-900">{loc.area}</p>
                      <p className="text-sm text-neutral-500">{loc.orders} orders • ${loc.revenue.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-neutral-900">${loc.revenue.toLocaleString()}</p>
                      <p className="text-sm text-neutral-500">{loc.avgDelivery} min avg</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'sales' && (
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-neutral-900 mb-6">Sales Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm font-medium text-neutral-500 border-b border-neutral-200">
                  <th className="pb-3 px-4">Date</th>
                  <th className="pb-3 px-4">Revenue</th>
                  <th className="pb-3 px-4">Orders</th>
                  <th className="pb-3 px-4">Avg Order</th>
                  <th className="pb-3 px-4">Customers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {revenueData.slice().reverse().map((day) => (
                  <tr key={day.fullDate} className="hover:bg-neutral-50">
                    <td className="py-3 px-4 text-sm text-neutral-600">{day.date}</td>
                    <td className="py-3 px-4 text-sm font-medium text-neutral-900">${day.revenue.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-neutral-600">{day.orders}</td>
                    <td className="py-3 px-4 text-sm text-neutral-600">${(day.revenue / day.orders).toFixed(2)}</td>
                    <td className="py-3 px-4 text-sm text-neutral-600">{day.customers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-6">Customer Acquisition</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" vertical={false} />
                  <XAxis dataKey="date" stroke="#737373" fontSize={11} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                  <YAxis stroke="#737373" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="customers" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-6">Customer Metrics</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-neutral-50">
                <p className="text-sm font-medium text-neutral-500">Repeat Customer Rate</p>
                <p className="text-3xl font-bold text-neutral-900 mt-1">68%</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50">
                <p className="text-sm font-medium text-neutral-500">Customer Lifetime Value</p>
                <p className="text-3xl font-bold text-neutral-900 mt-1">$156.00</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50">
                <p className="text-sm font-medium text-neutral-500">Avg Orders per Customer</p>
                <p className="text-3xl font-bold text-neutral-900 mt-1">4.2</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'operations' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-6">Order Status Distribution</h2>
            <div className="space-y-3">
              {[
                { status: 'Delivered', count: 456, color: '#22c55e' },
                { status: 'Out for Delivery', count: 23, color: '#3b82f6' },
                { status: 'Preparing', count: 34, color: '#ed781e' },
                { status: 'Confirmed', count: 45, color: '#3b82f6' },
                { status: 'Pending', count: 12, color: '#fbbf24' },
                { status: 'Cancelled', count: 8, color: '#ef4444' },
              ].map((item) => (
                <div key={item.status} className="flex items-center gap-4">
                  <div className="w-24 text-sm font-medium text-neutral-600">{item.status}</div>
                  <div className="flex-1 h-3 bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(item.count / 578) * 100}%`, backgroundColor: item.color }} />
                  </div>
                  <span className="text-sm font-medium text-neutral-900 w-16 text-right">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-neutral-900 mb-6">Operational Metrics</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-neutral-50">
                <p className="text-sm font-medium text-neutral-500">Kitchen Efficiency</p>
                <p className="text-2xl font-bold text-neutral-900 mt-1">92%</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50">
                <p className="text-sm font-medium text-neutral-500">On-Time Delivery</p>
                <p className="text-2xl font-bold text-neutral-900 mt-1">87%</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50">
                <p className="text-sm font-medium text-neutral-500">Order Accuracy</p>
                <p className="text-2xl font-bold text-neutral-900 mt-1">96%</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-50">
                <p className="text-sm font-medium text-neutral-500">Waste Rate</p>
                <p className="text-2xl font-bold text-neutral-900 mt-1">3.2%</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}