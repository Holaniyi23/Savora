import { useState } from 'react';
import { Plus, Search, Filter, Edit, Trash2, Eye, ChevronDown, ChevronUp, Image as ImageIcon, X } from 'lucide-react';

const mockCategories = [
  { id: '1', name: 'Appetizers', itemCount: 8, isActive: true },
  { id: '2', name: 'Main Courses', itemCount: 15, isActive: true },
  { id: '3', name: 'Pizza', itemCount: 10, isActive: true },
  { id: '4', name: 'Pasta', itemCount: 8, isActive: true },
  { id: '5', name: 'Salads', itemCount: 6, isActive: true },
  { id: '6', name: 'Desserts', itemCount: 7, isActive: true },
  { id: '7', name: 'Drinks', itemCount: 12, isActive: true },
];

const mockMenuItems = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, San Marzano tomatoes, basil, extra virgin olive oil',
    price: 18.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 20,
    tags: ['Popular', 'Vegetarian'],
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni, mozzarella, tomato sauce, oregano',
    price: 20.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: true,
    preparationTime: 20,
    tags: ['Popular', 'Spicy'],
  },
  {
    id: '3',
    name: 'Spaghetti Carbonara',
    description: 'Spaghetti, pancetta, egg, Pecorino Romano, black pepper',
    price: 16.99,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 18,
    tags: ['Popular'],
  },
  {
    id: '4',
    name: 'Caesar Salad',
    description: 'Romaine lettuce, parmesan, croutons, Caesar dressing, anchovies',
    price: 12.99,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 10,
    tags: ['Vegetarian', 'Healthy'],
  },
  {
    id: '5',
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa powder',
    price: 8.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 5,
    tags: ['Vegetarian', 'Popular'],
  },
  {
    id: '6',
    name: 'Garlic Bread',
    description: 'Fresh baked bread, garlic butter, parsley, parmesan',
    price: 6.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1573140247632-f8ca95d2f6d6?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 8,
    tags: ['Vegetarian', 'Popular'],
  },
  {
    id: '7',
    name: 'Wagyu Burger',
    description: 'Australian Wagyu beef, aged cheddar, caramelized onions, truffle aioli',
    price: 24.99,
    category: 'Main Courses',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    preparationTime: 15,
    tags: ['Bestseller', 'Premium'],
  },
  {
    id: '8',
    name: 'Salmon Sashimi',
    description: 'Fresh Atlantic salmon, soy sauce, wasabi, pickled ginger',
    price: 22.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=100&h=100&fit=crop',
    isAvailable: true,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
    isSpicy: false,
    preparationTime: 10,
    tags: ['Gluten-Free', 'Healthy'],
  },
];

const tagConfig = {
  vegetarian: { label: 'Vegetarian', className: 'badge-success' },
  vegan: { label: 'Vegan', className: 'badge-info' },
  glutenFree: { label: 'Gluten-Free', className: 'badge-warning' },
  spicy: { label: 'Spicy', className: 'badge-danger' },
  popular: { label: 'Popular', className: 'badge-primary' },
  bestseller: { label: 'Bestseller', className: 'badge-primary' },
  healthy: { label: 'Healthy', className: 'badge-success' },
  premium: { label: 'Premium', className: 'badge-secondary' },
};

export default function MenuManagement() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<typeof mockMenuItems[0] | null>(null);
  const [viewingItem, setViewingItem] = useState<typeof mockMenuItems[0] | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['1', '2', '3']);

  const filteredItems = mockMenuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesAvailability = availabilityFilter === 'all' ||
      (availabilityFilter === 'available' && item.isAvailable) ||
      (availabilityFilter === 'unavailable' && !item.isAvailable);
    return matchesSearch && matchesCategory && matchesAvailability;
  });

  const categoriesWithItems = mockCategories.map((cat) => ({
    ...cat,
    items: filteredItems.filter((item) => item.category === cat.name),
  })).filter((cat) => cat.items.length > 0 || categoryFilter === 'all' || categoryFilter === cat.id);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
    );
  };

  const handleToggleAvailability = (itemId: string) => {
    console.log(`Toggling availability for ${itemId}`);
  };

  const handleDelete = (itemId: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      console.log(`Deleting item ${itemId}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Menu Management</h1>
          <p className="text-neutral-500">Manage your restaurant's menu items and categories</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Menu Item
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input w-auto"
          >
            <option value="all">All Categories</option>
            {mockCategories.map((cat) => (
              <option key={cat.id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
          <select
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
            className="input w-auto"
          >
            <option value="all">All Items</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>
      </div>

      {/* Categories with Items */}
      <div className="space-y-4">
        {categoriesWithItems.map((category) => (
          <div key={category.id} className="card">
            <button
              onClick={() => toggleCategory(category.id)}
              className="w-full p-4 flex items-center justify-between hover:bg-neutral-50"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">{category.name}</h3>
                  <p className="text-sm text-neutral-500">{category.itemCount} items</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={category.isActive ? 'badge-success' : 'badge-neutral'}>
                  {category.isActive ? 'Active' : 'Inactive'}
                </span>
                <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform ${expandedCategories.includes(category.id) ? 'rotate-180' : ''}`} />
              </div>
            </button>

            {expandedCategories.includes(category.id) && (
              <div className="border-t border-neutral-200 divide-y divide-neutral-200">
                {category.items.length === 0 ? (
                  <div className="p-8 text-center text-neutral-500">
                    No items in this category
                  </div>
                ) : (
                  category.items.map((item) => (
                    <div key={item.id} className="p-4 flex items-center gap-4 hover:bg-neutral-50">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-neutral-900 truncate">{item.name}</h4>
                          {item.isVegetarian && <span className={tagConfig.vegetarian.className}>{tagConfig.vegetarian.label}</span>}
                          {item.isVegan && <span className={tagConfig.vegan.className}>{tagConfig.vegan.label}</span>}
                          {item.isGlutenFree && <span className={tagConfig.glutenFree.className}>{tagConfig.glutenFree.label}</span>}
                          {item.isSpicy && <span className={tagConfig.spicy.className}>{tagConfig.spicy.label}</span>}
                        </div>
                        <p className="text-sm text-neutral-500 truncate mt-1">{item.description}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="font-semibold text-neutral-900">${item.price.toFixed(2)}</span>
                          <span className="text-sm text-neutral-500">{item.preparationTime} min prep</span>
                          <span className={item.isAvailable ? 'badge-success' : 'badge-neutral'}>
                            {item.isAvailable ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setViewingItem(item)}
                          className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-600"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingItem(item)}
                          className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-600"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleAvailability(item.id)}
                          className={`p-2 rounded-lg ${item.isAvailable ? 'hover:bg-green-50 text-green-600' : 'hover:bg-red-50 text-red-600'}`}
                          title={item.isAvailable ? 'Mark Unavailable' : 'Mark Available'}
                        >
                          {item.isAvailable ? <CheckCircle className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || editingItem) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => { setShowAddModal(false); setEditingItem(null); }}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-neutral-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg font-semibold text-neutral-900">{editingItem ? 'Edit Menu Item' : 'Add Menu Item'}</h2>
              <button onClick={() => { setShowAddModal(false); setEditingItem(null); }} className="p-2 rounded-lg hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Item Name *</label>
                  <input type="text" className="input" placeholder="e.g., Margherita Pizza" defaultValue={editingItem?.name} />
                </div>
                <div>
                  <label className="label">Category *</label>
                  <select className="input">
                    {mockCategories.map((cat) => (
                      <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input min-h-[100px]" placeholder="Describe the item..." defaultValue={editingItem?.description} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="label">Price ($) *</label>
                  <input type="number" step="0.01" className="input" placeholder="18.99" defaultValue={editingItem?.price} />
                </div>
                <div>
                  <label className="label">Preparation Time (min)</label>
                  <input type="number" className="input" placeholder="20" defaultValue={editingItem?.preparationTime} />
                </div>
                <div>
                  <label className="label">Image URL</label>
                  <input type="text" className="input" placeholder="https://..." defaultValue={editingItem?.image} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="available" className="w-4 h-4 rounded border-neutral-300" defaultChecked={editingItem?.isAvailable ?? true} />
                  <label htmlFor="available" className="text-sm font-medium text-neutral-700">Available</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="vegetarian" className="w-4 h-4 rounded border-neutral-300" defaultChecked={editingItem?.isVegetarian} />
                  <label htmlFor="vegetarian" className="text-sm font-medium text-neutral-700">Vegetarian</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="vegan" className="w-4 h-4 rounded border-neutral-300" defaultChecked={editingItem?.isVegan} />
                  <label htmlFor="vegan" className="text-sm font-medium text-neutral-700">Vegan</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="glutenFree" className="w-4 h-4 rounded border-neutral-300" defaultChecked={editingItem?.isGlutenFree} />
                  <label htmlFor="glutenFree" className="text-sm font-medium text-neutral-700">Gluten-Free</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="spicy" className="w-4 h-4 rounded border-neutral-300" defaultChecked={editingItem?.isSpicy} />
                  <label htmlFor="spicy" className="text-sm font-medium text-neutral-700">Spicy</label>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200">
                <button onClick={() => { setShowAddModal(false); setEditingItem(null); }} className="btn-secondary">Cancel</button>
                <button className="btn-primary">{editingItem ? 'Update Item' : 'Add Item'}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setViewingItem(null)}>
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-neutral-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg font-semibold text-neutral-900">Item Details</h2>
              <button onClick={() => setViewingItem(null)} className="p-2 rounded-lg hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <img src={viewingItem.image} alt={viewingItem.name} className="w-full h-48 rounded-lg object-cover" />
              <div>
                <h3 className="text-xl font-bold text-neutral-900">{viewingItem.name}</h3>
                <p className="text-neutral-500 mt-1">{viewingItem.description}</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {viewingItem.isVegetarian && <span className={tagConfig.vegetarian.className}>{tagConfig.vegetarian.label}</span>}
                {viewingItem.isVegan && <span className={tagConfig.vegan.className}>{tagConfig.vegan.label}</span>}
                {viewingItem.isGlutenFree && <span className={tagConfig.glutenFree.className}>{tagConfig.glutenFree.label}</span>}
                {viewingItem.isSpicy && <span className={tagConfig.spicy.className}>{tagConfig.spicy.label}</span>}
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-neutral-500">Category</p>
                  <p className="font-medium">{viewingItem.category}</p>
                </div>
                <div>
                  <p className="text-neutral-500">Price</p>
                  <p className="font-medium">${viewingItem.price.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-neutral-500">Prep Time</p>
                  <p className="font-medium">{viewingItem.preparationTime} min</p>
                </div>
                <div>
                  <p className="text-neutral-500">Status</p>
                  <p className="font-medium">{viewingItem.isAvailable ? 'Available' : 'Unavailable'}</p>
                </div>
              </div>
              <button onClick={() => setViewingItem(null)} className="btn-secondary w-full">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { CheckCircle } from 'lucide-react';