import { useState } from 'react';
import { User, Bell, Moon, Globe, Shield, Key, Palette, Save, Loader2 } from 'lucide-react';
import { useAuthStore } from '../hooks/useAuthStore';

const navItems = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'api', label: 'API Keys', icon: Key },
];

export default function Settings() {
  const { user, updateUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || 'Admin User',
    email: user?.email || 'admin@savora.com',
    phone: '',
    restaurantName: 'Savora Restaurant',
    restaurantAddress: '123 Main St, New York, NY 10001',
    restaurantPhone: '+1 (555) 123-4567',
    restaurantEmail: 'info@savora.com',
    cuisineType: 'Italian',
    timezone: 'America/New_York',
    currency: 'USD',
    language: 'en',
    emailNotifications: true,
    pushNotifications: true,
    orderNotifications: true,
    marketingEmails: false,
    darkMode: false,
    compactMode: false,
  });

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (activeTab === 'profile') {
      updateUser({ fullName: formData.fullName, email: formData.email });
    }
    setIsSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Settings</h1>
        <p className="text-neutral-500">Manage your account and restaurant settings</p>
      </div>

      {/* Tabs Navigation */}
      <div className="card overflow-hidden">
        <div className="border-b border-neutral-200">
          <nav className="flex overflow-x-auto" aria-label="Settings sections">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === item.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:bg-neutral-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'profile' && (
            <ProfileSettings formData={formData} setFormData={setFormData} isSaving={isSaving} onSave={handleSave} />
          )}
          {activeTab === 'notifications' && (
            <NotificationSettings formData={formData} setFormData={setFormData} isSaving={isSaving} onSave={handleSave} />
          )}
          {activeTab === 'appearance' && (
            <AppearanceSettings formData={formData} setFormData={setFormData} isSaving={isSaving} onSave={handleSave} />
          )}
          {activeTab === 'security' && (
            <SecuritySettings isSaving={isSaving} onSave={handleSave} />
          )}
          {activeTab === 'api' && (
            <APISettings isSaving={isSaving} onSave={handleSave} />
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileSettings({ formData, setFormData, isSaving, onSave }: any) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Full Name</label>
            <input
              type="text"
              className="input"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Email Address</label>
            <input
              type="email"
              className="input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Phone Number</label>
            <input
              type="tel"
              className="input"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Restaurant Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Restaurant Name</label>
            <input
              type="text"
              className="input"
              value={formData.restaurantName}
              onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Cuisine Type</label>
            <select className="input" value={formData.cuisineType} onChange={(e) => setFormData({ ...formData, cuisineType: e.target.value })}>
              <option value="Italian">Italian</option>
              <option value="Mexican">Mexican</option>
              <option value="Chinese">Chinese</option>
              <option value="Japanese">Japanese</option>
              <option value="American">American</option>
              <option value="Indian">Indian</option>
              <option value="Thai">Thai</option>
              <option value="Mediterranean">Mediterranean</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label">Address</label>
            <textarea className="input min-h-[100px]" value={formData.restaurantAddress} onChange={(e) => setFormData({ ...formData, restaurantAddress: e.target.value })} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input type="tel" className="input" value={formData.restaurantPhone} onChange={(e) => setFormData({ ...formData, restaurantPhone: e.target.value })} />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" value={formData.restaurantEmail} onChange={(e) => setFormData({ ...formData, restaurantEmail: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Localization</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="label">Timezone</label>
            <select className="input" value={formData.timezone} onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Paris">Paris (CET)</option>
            </select>
          </div>
          <div>
            <label className="label">Currency</label>
            <select className="input" value={formData.currency} onChange={(e) => setFormData({ ...formData, currency: e.target.value })}>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CAD">CAD ($)</option>
              <option value="AUD">AUD ($)</option>
            </select>
          </div>
          <div>
            <label className="label">Language</label>
            <select className="input" value={formData.language} onChange={(e) => setFormData({ ...formData, language: e.target.value })}>
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="pt">Portuguese</option>
              <option value="zh">Chinese</option>
              <option value="ar">Arabic</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-neutral-200">
        <button type="submit" className="btn-primary" disabled={isSaving}>
          {isSaving ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Saving...</> : <Save className="w-4 h-4 mr-2" />Save Changes</>
        </button>
      </div>
    </form>
  );
}

function NotificationSettings({ formData, setFormData, isSaving, onSave }: any) {
  const toggle = (key: string) => setFormData({ ...formData, [key]: !formData[key] });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Email Notifications</h2>
        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 rounded-lg bg-neutral-50">
            <div>
              <p className="font-medium text-neutral-900">New Order Alerts</p>
              <p className="text-sm text-neutral-500">Receive email when a new order is placed</p>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
              checked={formData.emailNotifications}
              onChange={() => toggle('emailNotifications')}
            />
          </label>
          <label className="flex items-center justify-between p-4 rounded-lg bg-neutral-50">
            <div>
              <p className="font-medium text-neutral-900">Order Status Updates</p>
              <p className="text-sm text-neutral-500">Get notified when order status changes</p>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
              checked={formData.orderNotifications}
              onChange={() => toggle('orderNotifications')}
            />
          </label>
          <label className="flex items-center justify-between p-4 rounded-lg bg-neutral-50">
            <div>
              <p className="font-medium text-neutral-900">Marketing Emails</p>
              <p className="text-sm text-neutral-500">Receive promotions and updates from Savora</p>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
              checked={formData.marketingEmails}
              onChange={() => toggle('marketingEmails')}
            />
          </label>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Push Notifications</h2>
        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 rounded-lg bg-neutral-50">
            <div>
              <p className="font-medium text-neutral-900">Enable Push Notifications</p>
              <p className="text-sm text-neutral-500">Receive real-time alerts on your device</p>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
              checked={formData.pushNotifications}
              onChange={() => toggle('pushNotifications')}
            />
          </label>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-neutral-200">
        <button type="submit" className="btn-primary" disabled={isSaving}>
          {isSaving ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Saving...</> : <Save className="w-4 h-4 mr-2" />Save Changes</>
        </button>
      </div>
    </form>
  );
}

function AppearanceSettings({ formData, setFormData, isSaving, onSave }: any) {
  const toggle = (key: string) => setFormData({ ...formData, [key]: !formData[key] });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Theme</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['light', 'dark', 'system'].map((theme) => (
            <label
              key={theme}
              className={`relative cursor-pointer p-4 rounded-lg border-2 transition-colors ${
                formData.theme === theme
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-neutral-200 hover:border-neutral-300'
              }`}
            >
              <input
                type="radio"
                name="theme"
                value={theme}
                checked={formData.theme === theme}
                onChange={() => setFormData({ ...formData, theme })}
                className="sr-only"
              />
              <div className="text-center">
                <div className={`w-16 h-16 rounded-lg mx-auto mb-2 ${theme === 'light' ? 'bg-white border border-neutral-200' : theme === 'dark' ? 'bg-neutral-900' : 'bg-gradient-to-r from-white to-neutral-900'}`} />
                <p className="font-medium text-neutral-900 capitalize">{theme}</p>
                <p className="text-sm text-neutral-500 mt-1">
                  {theme === 'light' && 'Always light mode'}
                  {theme === 'dark' && 'Always dark mode'}
                  {theme === 'system' && 'Match system preference'}
                </p>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Display</h2>
        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 rounded-lg bg-neutral-50">
            <div>
              <p className="font-medium text-neutral-900">Compact Mode</p>
              <p className="text-sm text-neutral-500">Reduce spacing for more content on screen</p>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
              checked={formData.compactMode}
              onChange={() => toggle('compactMode')}
            />
          </label>
          <label className="flex items-center justify-between p-4 rounded-lg bg-neutral-50">
            <div>
              <p className="font-medium text-neutral-900">Show Sidebar Icons Only</p>
              <p className="text-sm text-neutral-500">Collapse sidebar to show only icons</p>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
              checked={formData.sidebarCollapsed}
              onChange={() => toggle('sidebarCollapsed')}
            />
          </label>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-neutral-200">
        <button type="submit" className="btn-primary" disabled={isSaving}>
          {isSaving ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Saving...</> : <Save className="w-4 h-4 mr-2" />Save Changes</>
        </button>
      </div>
    </form>
  );
}

function SecuritySettings({ isSaving, onSave }: any) {
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Change Password</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="label">Current Password</label>
            <input type="password" className="input" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} />
          </div>
          <div>
            <label className="label">New Password</label>
            <input type="password" className="input" value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} />
            <p className="text-sm text-neutral-500 mt-1">Must be at least 8 characters with uppercase, lowercase, number, and special character</p>
          </div>
          <div>
            <label className="label">Confirm New Password</label>
            <input type="password" className="input" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Two-Factor Authentication</h2>
        <div className="p-4 rounded-lg bg-neutral-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-neutral-900">Two-Factor Authentication</p>
              <p className="text-sm text-neutral-500">Add an extra layer of security to your account</p>
            </div>
            <button className="btn-secondary">Enable 2FA</button>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 pt-6">
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Active Sessions</h2>
        <div className="space-y-3">
          {[
            { device: 'Chrome on MacOS', location: 'New York, USA', current: true, lastActive: 'Now' },
            { device: 'Safari on iPhone', location: 'New York, USA', current: false, lastActive: '2 hours ago' },
            { device: 'Firefox on Windows', location: 'Unknown', current: false, lastActive: '3 days ago' },
          ].map((session, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-neutral-50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M12 17h.01M18 12a6 6 0 01-6 6H6a6 6 0 01-6-6V6a6 6 0 016-6h12a6 6 0 016 6v6.5" /></svg>
                </div>
                <div>
                  <p className="font-medium text-neutral-900">{session.device}</p>
                  <p className="text-sm text-neutral-500">{session.location} • {session.lastActive}</p>
                </div>
              </div>
              {session.current ? (
                <span className="badge-success">Current</span>
              ) : (
                <button className="text-sm text-red-600 hover:text-red-700 font-medium">Revoke</button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-neutral-200">
        <button type="submit" className="btn-primary" disabled={isSaving}>
          {isSaving ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Saving...</> : <Save className="w-4 h-4 mr-2" />Update Password</>
        </button>
      </div>
    </form>
  );
}

function APISettings({ isSaving, onSave }: any) {
  const [apiKeys] = useState([
    { id: '1', name: 'Mobile App', key: 'sk_live_••••••••••••••••', created: '2024-01-10', lastUsed: '2 hours ago', status: 'active' },
    { id: '2', name: 'Web Dashboard', key: 'sk_live_••••••••••••••••', created: '2024-01-12', lastUsed: '1 day ago', status: 'active' },
    { id: '3', name: 'Third-party Integration', key: 'sk_test_••••••••••••••••', created: '2024-01-14', lastUsed: 'Never', status: 'inactive' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-neutral-900">API Keys</h2>
        <button className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Generate New Key
        </button>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm font-medium text-neutral-500 border-b border-neutral-200">
                <th className="pb-3 px-6">Name</th>
                <th className="pb-3 px-6">Key</th>
                <th className="pb-3 px-6">Created</th>
                <th className="pb-3 px-6">Last Used</th>
                <th className="pb-3 px-6">Status</th>
                <th className="pb-3 px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {apiKeys.map((key) => (
                <tr key={key.id} className="hover:bg-neutral-50">
                  <td className="py-4 px-6">
                    <p className="font-medium text-neutral-900">{key.name}</p>
                  </td>
                  <td className="py-4 px-6">
                    <code className="font-mono text-sm text-neutral-600">{key.key}</code>
                  </td>
                  <td className="py-4 px-6 text-sm text-neutral-500">{key.created}</td>
                  <td className="py-4 px-6 text-sm text-neutral-500">{key.lastUsed}</td>
                  <td className="py-4 px-6">
                    <span className={`badge ${key.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>
                      {key.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-600" title="Copy Key">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-50 text-red-600" title="Revoke Key">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card p-6 bg-neutral-50 border-neutral-200">
        <h3 className="font-semibold text-neutral-900 mb-2">Webhook Endpoints</h3>
        <p className="text-sm text-neutral-500 mb-4">Configure webhook URLs to receive real-time events</p>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input type="text" className="input flex-1" placeholder="https://your-domain.com/webhook" />
            <select className="input w-auto">
              <option>Order Created</option>
              <option>Order Updated</option>
              <option>Payment Received</option>
              <option>All Events</option>
            </select>
            <button className="btn-secondary">Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Plus, Copy, Trash2, Save, Loader2 } from 'lucide-react';