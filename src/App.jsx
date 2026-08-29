import { useState } from 'react';
import { 
  Home, 
  Folder, 
  FileText, 
  Settings, 
  Hammer, 
  Trash2, 
  Plus, 
  CheckCircle,
  Menu,
  X,
  User
} from 'lucide-react';

// Toast Notification Component
const Toast = ({ message, show, onClose }) => {
  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 toast-enter">
      <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3">
        <CheckCircle size={20} strokeWidth={2} />
        <span className="font-medium">{message}</span>
        <button 
          onClick={onClose}
          className="ml-2 hover:bg-green-700 rounded p-1 transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

// Line Item Row Component
const LineItemRow = ({ item, onChange, onRemove, canRemove }) => {
  return (
    <div className="flex gap-3 items-center transition-all duration-200 hover:bg-gray-50 -mx-3 px-3 py-2 rounded-md group">
      <input
        type="text"
        placeholder="Description"
        value={item.description}
        onChange={(e) => onChange(item.id, 'description', e.target.value)}
        className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
      />
      <input
        type="number"
        placeholder="Qty"
        value={item.quantity}
        onChange={(e) => onChange(item.id, 'quantity', e.target.value)}
        className="w-20 rounded-md border border-gray-300 px-3 py-2 text-sm text-center focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
        min="0"
      />
      <input
        type="number"
        placeholder="Unit Cost"
        value={item.unitCost}
        onChange={(e) => onChange(item.id, 'unitCost', e.target.value)}
        className="w-28 rounded-md border border-gray-300 px-3 py-2 text-sm text-right focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
        min="0"
        step="0.01"
      />
      <button
        onClick={() => onRemove(item.id)}
        disabled={!canRemove}
        className={`p-2 rounded-md transition-all duration-200 ${
          canRemove 
            ? 'text-red-500 hover:bg-red-50 hover:text-red-600' 
            : 'text-gray-300 cursor-not-allowed'
        }`}
      >
        <Trash2 size={18} strokeWidth={2} />
      </button>
    </div>
  );
};

// Main App Component
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('materials');
  const [showToast, setShowToast] = useState(false);
  
  // Project state
  const [project, setProject] = useState({
    name: '',
    clientName: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  // Line items state - start with one empty row each
  const [materials, setMaterials] = useState([
    { id: Date.now(), description: '', quantity: '', unitCost: '' }
  ]);
  const [labor, setLabor] = useState([
    { id: Date.now() + 1, description: '', quantity: '', unitCost: '' }
  ]);

  // Navigation items
  const navItems = [
    { name: 'Dashboard', icon: Home, active: true },
    { name: 'Projects', icon: Folder, active: false },
    { name: 'Bids', icon: FileText, active: false },
    { name: 'Settings', icon: Settings, active: false }
  ];

  // Calculate totals
  const calculateSubtotal = (items) => {
    return items.reduce((sum, item) => {
      const qty = parseFloat(item.quantity) || 0;
      const cost = parseFloat(item.unitCost) || 0;
      return sum + (qty * cost);
    }, 0);
  };

  const materialsSubtotal = calculateSubtotal(materials);
  const laborSubtotal = calculateSubtotal(labor);
  const grandTotal = materialsSubtotal + laborSubtotal;

  // Handlers
  const handleProjectChange = (field, value) => {
    setProject(prev => ({ ...prev, [field]: value }));
  };

  const handleMaterialChange = (id, field, value) => {
    setMaterials(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleLaborChange = (id, field, value) => {
    setLabor(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const addMaterial = () => {
    setMaterials(prev => [...prev, { id: Date.now(), description: '', quantity: '', unitCost: '' }]);
  };

  const addLabor = () => {
    setLabor(prev => [...prev, { id: Date.now(), description: '', quantity: '', unitCost: '' }]);
  };

  const removeMaterial = (id) => {
    if (materials.length > 1) {
      setMaterials(prev => prev.filter(item => item.id !== id));
    }
  };

  const removeLabor = (id) => {
    if (labor.length > 1) {
      setLabor(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleGeneratePDF = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
    
    // Trigger print dialog as PDF fallback
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Hammer size={20} strokeWidth={2} className="text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">BidBuilder</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href="#"
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    item.active
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon size={18} strokeWidth={2} />
                  {item.name}
                </a>
              ))}
            </nav>

            {/* User Avatar & Mobile Menu Button */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 font-semibold">
                <User size={20} strokeWidth={2} />
              </div>
              
              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <nav className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href="#"
                  className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
                    item.active
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <item.icon size={18} strokeWidth={2} />
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Create New Project Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Card Header */}
            <div className="px-8 py-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">Create New Project</h1>
              <p className="text-gray-500 mt-1">Fill in the details below</p>
            </div>

            {/* Card Content */}
            <div className="px-8 py-6">
              {/* Project Details Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Name
                  </label>
                  <input
                    type="text"
                    value={project.name}
                    onChange={(e) => handleProjectChange('name', e.target.value)}
                    placeholder="Enter project name"
                    className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={project.clientName}
                    onChange={(e) => handleProjectChange('clientName', e.target.value)}
                    placeholder="Enter client name"
                    className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Date
                  </label>
                  <input
                    type="date"
                    value={project.date}
                    onChange={(e) => handleProjectChange('date', e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    value={project.description}
                    onChange={(e) => handleProjectChange('description', e.target.value)}
                    placeholder="Enter project description"
                    rows={3}
                    className="w-full rounded-md border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
              </div>

              {/* Line Items Section */}
              <div className="border-t border-gray-200 pt-8">
                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setActiveTab('materials')}
                    className={`px-5 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeTab === 'materials'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Materials
                  </button>
                  <button
                    onClick={() => setActiveTab('labor')}
                    className={`px-5 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeTab === 'labor'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Labor
                  </button>
                </div>

                {/* Line Items */}
                <div className="mb-6">
                  <div className="space-y-2">
                    {activeTab === 'materials' ? (
                      materials.map((item) => (
                        <LineItemRow
                          key={item.id}
                          item={item}
                          onChange={handleMaterialChange}
                          onRemove={removeMaterial}
                          canRemove={materials.length > 1}
                        />
                      ))
                    ) : (
                      labor.map((item) => (
                        <LineItemRow
                          key={item.id}
                          item={item}
                          onChange={handleLaborChange}
                          onRemove={removeLabor}
                          canRemove={labor.length > 1}
                        />
                      ))
                    )}
                  </div>

                  {/* Add Button */}
                  <button
                    onClick={activeTab === 'materials' ? addMaterial : addLabor}
                    className="mt-4 flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition-all duration-200"
                  >
                    <Plus size={18} strokeWidth={2} />
                    Add {activeTab === 'materials' ? 'Material' : 'Labor'}
                  </button>
                </div>

                {/* Subtotals */}
                <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600 font-medium">Materials Subtotal</span>
                    <span className="text-lg font-semibold text-gray-900">
                      {formatCurrency(materialsSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600 font-medium">Labor Subtotal</span>
                    <span className="text-lg font-semibold text-gray-900">
                      {formatCurrency(laborSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <span className="text-gray-900 font-bold text-lg">Grand Total</span>
                    <span className="text-2xl font-bold text-indigo-600">
                      {formatCurrency(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Generate PDF Button */}
              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleGeneratePDF}
                  className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-md text-sm font-medium shadow-sm hover:bg-indigo-700 hover:shadow-md transition-all duration-200"
                >
                  <FileText size={18} strokeWidth={2} />
                  Generate PDF Bid
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Printable Area (hidden unless printing) */}
      <div id="printable-area" className="hidden print:block">
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Hammer size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">BidBuilder</h1>
              <p className="text-gray-500 text-sm">Professional Bid Proposal</p>
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Project Details</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Project Name</p>
                <p className="font-medium">{project.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-500">Client</p>
                <p className="font-medium">{project.clientName || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-500">Date</p>
                <p className="font-medium">{project.date}</p>
              </div>
              {project.description && (
                <div className="col-span-2">
                  <p className="text-gray-500">Description</p>
                  <p className="font-medium">{project.description}</p>
                </div>
              )}
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Materials</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 font-medium">Description</th>
                  <th className="text-right py-2 font-medium">Qty</th>
                  <th className="text-right py-2 font-medium">Unit Cost</th>
                  <th className="text-right py-2 font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {materials.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-2">{item.description || '-'}</td>
                    <td className="text-right py-2">{item.quantity || '0'}</td>
                    <td className="text-right py-2">{formatCurrency(parseFloat(item.unitCost) || 0)}</td>
                    <td className="text-right py-2 font-medium">
                      {formatCurrency((parseFloat(item.quantity) || 0) * (parseFloat(item.unitCost) || 0))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="text-right mt-4 font-semibold">
              Materials Subtotal: {formatCurrency(materialsSubtotal)}
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-6 mt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Labor</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 font-medium">Description</th>
                  <th className="text-right py-2 font-medium">Qty</th>
                  <th className="text-right py-2 font-medium">Unit Cost</th>
                  <th className="text-right py-2 font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {labor.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-2">{item.description || '-'}</td>
                    <td className="text-right py-2">{item.quantity || '0'}</td>
                    <td className="text-right py-2">{formatCurrency(parseFloat(item.unitCost) || 0)}</td>
                    <td className="text-right py-2 font-medium">
                      {formatCurrency((parseFloat(item.quantity) || 0) * (parseFloat(item.unitCost) || 0))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="text-right mt-4 font-semibold">
              Labor Subtotal: {formatCurrency(laborSubtotal)}
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-6 mt-6">
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900">
                Grand Total: {formatCurrency(grandTotal)}
              </p>
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-6 mt-8">
            <p className="text-sm text-gray-500">
              This bid is valid for 30 days from the date of issue. Thank you for considering our services.
            </p>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <Toast 
        message="Bid PDF generated!" 
        show={showToast} 
        onClose={() => setShowToast(false)} 
      />
    </div>
  );
}
