import React, { useState, useEffect } from 'react';
import {
  getCurrentAdmin,
  logoutAdmin,
  AdminUser,
  setStoredAdminPassword,
} from '../../lib/auth';
import {
  getServices,
  saveService,
  deleteService,
  getProducts,
  saveProduct,
  deleteProduct,
  getProjects,
  saveProject,
  deleteProject,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  getSiteSettings,
  saveSiteSettings,
  getActivityLogs,
  getSystemStorageInfo,
  resetAllDataToDefaults,
} from '../../lib/storage';
import {
  Service,
  Product,
  Project,
  Enquiry,
  SiteSettings,
  ActivityLog,
} from '../../types';
import {
  Shield,
  Layers,
  Box,
  Briefcase,
  Mail,
  Settings,
  Activity,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  XCircle,
  Search,
  Download,
  Upload,
  RefreshCw,
  ExternalLink,
  Lock,
} from 'lucide-react';

interface AdminDashboardPageProps {
  navigate: (path: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ navigate }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState<
    'overview' | 'services' | 'products' | 'projects' | 'enquiries' | 'settings' | 'logs'
  >('overview');

  // Stored state
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [systemInfo, setSystemInfo] = useState<any>(null);

  // Filters & search
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<string>('all');

  // Modals / Editors
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const loadAllData = async () => {
    const [srv, prod, proj, enq, sett, logs] = await Promise.all([
      getServices(),
      getProducts(),
      getProjects(),
      getEnquiries(),
      getSiteSettings(),
      getActivityLogs(),
    ]);
    setServices(srv);
    setProducts(prod);
    setProjects(proj);
    setEnquiries(enq);
    setSiteSettings(sett);
    setActivityLogs(logs);
    setSystemInfo(getSystemStorageInfo());
  };

  useEffect(() => {
    const current = getCurrentAdmin();
    if (!current) {
      navigate('/admin/login');
      return;
    }
    setAdmin(current);
    loadAllData();

    const handler = () => loadAllData();
    window.addEventListener('nexfix_storage_update', handler);
    return () => window.removeEventListener('nexfix_storage_update', handler);
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const showNotice = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  // SERVICE ACTIONS
  const handleTogglePublishService = async (service: Service) => {
    const updated = { ...service, published: !service.published };
    await saveService(updated, admin?.email);
    showNotice(`Service "${service.title}" ${updated.published ? 'published' : 'unpublished'}.`);
    loadAllData();
  };

  const handleDeleteService = async (id: string) => {
    if (confirm('Delete this service?')) {
      await deleteService(id, admin?.email);
      showNotice('Service deleted.');
      loadAllData();
    }
  };

  const handleSaveServiceModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    await saveService(editingService, admin?.email);
    setEditingService(null);
    showNotice('Service saved successfully.');
    loadAllData();
  };

  // PRODUCT ACTIONS
  const handleTogglePublishProduct = async (product: Product) => {
    const updated = { ...product, published: !product.published };
    await saveProduct(updated, admin?.email);
    showNotice(`Product "${product.name}" ${updated.published ? 'published' : 'unpublished'}.`);
    loadAllData();
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Delete this product entry?')) {
      await deleteProduct(id, admin?.email);
      showNotice('Product deleted.');
      loadAllData();
    }
  };

  const handleSaveProductModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    await saveProduct(editingProduct, admin?.email);
    setEditingProduct(null);
    showNotice('Product saved successfully.');
    loadAllData();
  };

  // PROJECT ACTIONS
  const handleDeleteProject = async (id: string) => {
    if (confirm('Delete this portfolio project?')) {
      await deleteProject(id, admin?.email);
      showNotice('Portfolio project deleted.');
      loadAllData();
    }
  };

  const handleSaveProjectModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    await saveProject(editingProject, admin?.email);
    setEditingProject(null);
    showNotice('Portfolio project saved successfully.');
    loadAllData();
  };

  // ENQUIRY ACTIONS
  const handleUpdateStatus = async (id: string, status: Enquiry['status']) => {
    await updateEnquiryStatus(id, status, undefined, admin?.email);
    showNotice(`Enquiry status updated to "${status}".`);
    loadAllData();
    if (selectedEnquiry && selectedEnquiry.id === id) {
      setSelectedEnquiry({ ...selectedEnquiry, status });
    }
  };

  const handleSaveEnquiryNotes = async (id: string, notes: string) => {
    await updateEnquiryStatus(id, selectedEnquiry?.status || 'new', notes, admin?.email);
    showNotice('Internal enquiry notes updated.');
    loadAllData();
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (confirm('Delete this enquiry record?')) {
      await deleteEnquiry(id, admin?.email);
      setSelectedEnquiry(null);
      showNotice('Enquiry record deleted.');
      loadAllData();
    }
  };

  // SITE SETTINGS ACTION
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteSettings) return;
    await saveSiteSettings(siteSettings, admin?.email);
    showNotice('Site settings updated.');
    loadAllData();
  };

  // DATA EXPORT / IMPORT
  const handleExportData = () => {
    const data = {
      services,
      products,
      projects,
      enquiries,
      siteSettings,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexfix_backup_${Date.now()}.json`;
    a.click();
    showNotice('Database snapshot exported.');
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all records to default verified values? This cannot be undone.')) {
      resetAllDataToDefaults();
      showNotice('All data reset to initial verified catalogue.');
      loadAllData();
    }
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasswordInput.length < 6) {
      alert('Password must be at least 6 characters.');
      return;
    }
    setStoredAdminPassword(newPasswordInput);
    setNewPasswordInput('');
    showNotice('Administrator password updated successfully.');
  };

  // Filtered enquiries
  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = enquiryStatusFilter === 'all' || e.status === enquiryStatusFilter;
    const matchesSearch =
      enquirySearch === '' ||
      e.fullName.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.email.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.service.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.description.toLowerCase().includes(enquirySearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#040714] text-slate-100">
      {/* Admin Top Navigation */}
      <header className="border-b border-slate-800 bg-[#060a1e] sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-600 to-indigo-600 text-white font-black text-sm">
              N
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span>NexFix Administration</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                  Secure Console
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                {admin?.email} ({admin?.role})
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="text-xs text-slate-400 hover:text-white transition-colors hidden sm:inline"
            >
              View Public Website
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-300 bg-red-950/40 hover:bg-red-900/40 border border-red-800/40 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1 border-t border-slate-800/60 py-1 text-xs">
          {[
            { id: 'overview', label: 'Overview', icon: Shield },
            { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Mail },
            { id: 'services', label: `Services (${services.length})`, icon: Layers },
            { id: 'products', label: `Products (${products.length})`, icon: Box },
            { id: 'projects', label: `Portfolio (${projects.length})`, icon: Briefcase },
            { id: 'settings', label: 'Site Settings', icon: Settings },
            { id: 'logs', label: 'Activity Logs', icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-800/60 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Floating Notice Toast */}
      {feedbackMsg && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-cyan-950 border border-cyan-700 text-cyan-200 px-4 py-3 text-xs shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          {feedbackMsg}
        </div>
      )}

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* System storage indicator */}
            <div className="rounded-2xl border border-slate-800 bg-[#070b1e] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-cyan-400">Database Runtime Architecture</div>
                <div className="text-base font-semibold text-white mt-0.5">{systemInfo?.mode}</div>
                <p className="text-xs text-slate-400 mt-1">
                  All administrative updates immediately persist to the data layer and sync with public visitor views.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportData}
                  className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Backup JSON</span>
                </button>
                <button
                  onClick={handleResetData}
                  className="px-3 py-1.5 text-xs font-medium text-red-300 bg-red-950/40 border border-red-800/40 hover:bg-red-900/40 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>
            </div>

            {/* Counts Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-800 bg-[#06091a] p-5">
                <div className="text-xs text-slate-400">Total Enquiries</div>
                <div className="text-2xl font-bold font-mono text-white mt-1">{enquiries.length}</div>
                <div className="text-[11px] text-cyan-400 mt-1 font-mono">
                  {enquiries.filter((e) => e.status === 'new').length} New / Unreviewed
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#06091a] p-5">
                <div className="text-xs text-slate-400">Published Services</div>
                <div className="text-2xl font-bold font-mono text-white mt-1">
                  {services.filter((s) => s.published).length} / {services.length}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 font-mono">
                  6 Core Categories
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#06091a] p-5">
                <div className="text-xs text-slate-400">Ecosystem Products</div>
                <div className="text-2xl font-bold font-mono text-white mt-1">
                  {products.length}
                </div>
                <div className="text-[11px] text-indigo-400 mt-1 font-mono">
                  Snatch, NexGPT, NexDrive
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#06091a] p-5">
                <div className="text-xs text-slate-400">Portfolio Projects</div>
                <div className="text-2xl font-bold font-mono text-white mt-1">
                  {projects.length}
                </div>
                <div className="text-[11px] text-emerald-400 mt-1 font-mono">
                  Verified Case Studies
                </div>
              </div>
            </div>

            {/* Recent Enquiries Preview */}
            <div className="rounded-2xl border border-slate-800 bg-[#070b1e] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-white">Recent Client Enquiries</h2>
                <button
                  onClick={() => setActiveTab('enquiries')}
                  className="text-xs text-cyan-400 hover:underline"
                >
                  Manage All Enquiries →
                </button>
              </div>

              {enquiries.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500 font-mono">
                  No client enquiries received yet. Form submissions from the public website will appear here instantly.
                </div>
              ) : (
                <div className="divide-y divide-slate-800/60">
                  {enquiries.slice(0, 4).map((enq) => (
                    <div key={enq.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold text-white">{enq.fullName}</div>
                        <div className="text-[11px] text-slate-400">{enq.email} · {enq.service}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                          enq.status === 'new'
                            ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/40'
                            : 'text-slate-400 bg-slate-900 border border-slate-800'
                        }`}>
                          {enq.status}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedEnquiry(enq);
                            setActiveTab('enquiries');
                          }}
                          className="text-xs text-cyan-400 hover:text-cyan-300"
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: ENQUIRIES MANAGEMENT */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Client Project Enquiries</h2>
                <p className="text-xs text-slate-400">
                  Confidential inbound leads submitted through the project enquiry system.
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search leads..."
                    value={enquirySearch}
                    onChange={(e) => setEnquirySearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <select
                  value={enquiryStatusFilter}
                  onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Enquiry Table */}
              <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#070b1e] overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 bg-[#050816] text-slate-400 uppercase font-mono text-[10px]">
                    <tr>
                      <th className="p-3.5">Client</th>
                      <th className="p-3.5">Service</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {filteredEnquiries.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-6 text-center text-slate-500 font-mono">
                          No matching enquiries found.
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((enq) => (
                        <tr
                          key={enq.id}
                          onClick={() => setSelectedEnquiry(enq)}
                          className={`hover:bg-slate-800/30 cursor-pointer transition-colors ${
                            selectedEnquiry?.id === enq.id ? 'bg-cyan-950/20' : ''
                          }`}
                        >
                          <td className="p-3.5">
                            <div className="font-semibold text-white">{enq.fullName}</div>
                            <div className="text-[11px] text-slate-400">{enq.email}</div>
                          </td>
                          <td className="p-3.5 text-slate-300">{enq.service}</td>
                          <td className="p-3.5">
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                              enq.status === 'new'
                                ? 'text-cyan-400 bg-cyan-950/50 border border-cyan-800/40'
                                : enq.status === 'in_progress'
                                ? 'text-amber-400 bg-amber-950/50 border border-amber-800/40'
                                : 'text-slate-400 bg-slate-900 border border-slate-800'
                            }`}>
                              {enq.status}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteEnquiry(enq.id);
                              }}
                              className="p-1 hover:text-red-400 transition-colors"
                              title="Delete enquiry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Enquiry Inspector */}
              <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#080d24] p-6 space-y-4">
                {selectedEnquiry ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <div className="text-xs font-mono text-cyan-400">Ref: #{selectedEnquiry.id.slice(-6)}</div>
                        <h3 className="text-base font-bold text-white">{selectedEnquiry.fullName}</h3>
                      </div>
                      <select
                        value={selectedEnquiry.status}
                        onChange={(e) => handleUpdateStatus(selectedEnquiry.id, e.target.value as any)}
                        className="px-2.5 py-1 rounded bg-[#040714] border border-slate-700 text-xs text-white"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="in_progress">In Progress</option>
                        <option value="closed">Closed</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>

                    <div className="text-xs space-y-1.5 text-slate-300">
                      <div><strong className="text-slate-400">Email:</strong> {selectedEnquiry.email}</div>
                      <div><strong className="text-slate-400">Phone:</strong> {selectedEnquiry.phone || 'None provided'}</div>
                      <div><strong className="text-slate-400">Preferred:</strong> {selectedEnquiry.preferredContact}</div>
                      <div><strong className="text-slate-400">Budget:</strong> {selectedEnquiry.budget || 'Not specified'}</div>
                      <div><strong className="text-slate-400">Submitted:</strong> {new Date(selectedEnquiry.createdAt).toLocaleString()}</div>
                    </div>

                    <div className="pt-2 border-t border-slate-800">
                      <div className="text-xs font-semibold text-slate-300 mb-1">Project Description:</div>
                      <div className="p-3 rounded-lg bg-[#040714] border border-slate-800 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                        {selectedEnquiry.description}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800">
                      <div className="text-xs font-semibold text-slate-300 mb-1">Internal Notes:</div>
                      <textarea
                        rows={3}
                        defaultValue={selectedEnquiry.internalNotes || ''}
                        onBlur={(e) => handleSaveEnquiryNotes(selectedEnquiry.id, e.target.value)}
                        placeholder="Add private staff notes regarding follow-up, pricing discussion, or assigned engineer..."
                        className="w-full p-2.5 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="py-16 text-center text-xs text-slate-500 font-mono">
                    Select an enquiry row from the table to inspect details and assign follow-up notes.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES MANAGEMENT */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Services Catalogue</h2>
                <p className="text-xs text-slate-400">Manage public service offerings, delivery processes, and publishing state.</p>
              </div>
              <button
                onClick={() =>
                  setEditingService({
                    id: `srv-${Date.now()}`,
                    slug: `new-service-${Date.now()}`,
                    title: 'New Service Offering',
                    category: 'Website Development',
                    shortDescription: 'Short description of this capability...',
                    fullDescription: 'Detailed breakdown of engineering deliverables...',
                    benefits: ['Measurable outcome 1', 'Fast turnaround'],
                    features: ['Modern tech stack', 'Security hardened'],
                    targetAudience: 'Enterprises and growth companies',
                    deliveryProcess: [
                      { step: 1, title: 'Discovery', description: 'Requirements scope' },
                      { step: 2, title: 'Delivery', description: 'Implementation' },
                    ],
                    faqs: [],
                    published: true,
                    featured: false,
                    order: services.length + 1,
                  })
                }
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="rounded-2xl border border-slate-800 bg-[#070b1e] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-mono text-cyan-400">{srv.category}</span>
                      <button
                        onClick={() => handleTogglePublishService(srv)}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded cursor-pointer ${
                          srv.published
                            ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                            : 'bg-red-950/60 text-red-400 border border-red-800/40'
                        }`}
                      >
                        {srv.published ? 'Published' : 'Draft'}
                      </button>
                    </div>

                    <h3 className="text-base font-bold text-white">{srv.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{srv.shortDescription}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                    <button
                      onClick={() => setEditingService(srv)}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit Specifications</span>
                    </button>
                    <button
                      onClick={() => handleDeleteService(srv.id)}
                      className="text-xs text-red-400 hover:text-red-300 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Ecosystem Products</h2>
                <p className="text-xs text-slate-400">
                  Manage NexFix software products: Snatch, NexGPT, NexDrive, release notes, and download links.
                </p>
              </div>
              <button
                onClick={() =>
                  setEditingProduct({
                    id: `prod-${Date.now()}`,
                    slug: `new-product-${Date.now()}`,
                    name: 'New Product Name',
                    tagline: 'Product value proposition',
                    category: 'Artificial Intelligence',
                    description: 'Detailed description of this ecosystem tool...',
                    status: 'In Development',
                    version: 'v0.1.0',
                    platforms: ['Web', 'Android'],
                    features: ['Core feature 1', 'Core feature 2'],
                    published: true,
                    featured: true,
                    order: products.length + 1,
                  })
                }
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-2xl border border-slate-800 bg-[#070b1e] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-mono text-indigo-400">{prod.category}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                        {prod.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{prod.name}</h3>
                    <p className="text-xs text-cyan-400 mt-0.5">{prod.tagline}</p>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-3">{prod.description}</p>

                    <div className="mt-3 text-[11px] text-slate-500 font-mono">
                      URL: {prod.verifiedDownloadUrl ? prod.verifiedDownloadUrl : 'No public download link'}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                    <button
                      onClick={() => setEditingProduct(prod)}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit Product</span>
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="text-xs text-red-400 hover:text-red-300 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PORTFOLIO MANAGEMENT */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Portfolio Case Studies</h2>
                <p className="text-xs text-slate-400">Manage verified client deployments and engineering case studies.</p>
              </div>
              <button
                onClick={() =>
                  setEditingProject({
                    id: `proj-${Date.now()}`,
                    slug: `new-project-${Date.now()}`,
                    title: 'New Case Study',
                    clientType: 'Commercial Client',
                    summary: 'High-level project impact statement',
                    description: 'Detailed problem and implementation narrative',
                    technologies: ['React', 'TypeScript', 'Node.js'],
                    outcomes: ['30% efficiency increase', 'Zero downtime'],
                    category: 'Web Applications',
                    published: true,
                    featured: true,
                    order: projects.length + 1,
                  })
                }
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div key={proj.id} className="rounded-2xl border border-slate-800 bg-[#070b1e] p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-emerald-400">{proj.clientType}</span>
                    <span className="text-slate-500">{proj.category}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{proj.title}</h3>
                  <p className="text-xs text-slate-400">{proj.summary}</p>
                  <div className="pt-2 flex items-center justify-between border-t border-slate-800/60">
                    <button
                      onClick={() => setEditingProject(proj)}
                      className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit Case Study</span>
                    </button>
                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SITE SETTINGS */}
        {activeTab === 'settings' && siteSettings && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h2 className="text-xl font-bold text-white">Website & Brand Settings</h2>
              <p className="text-xs text-slate-400">Configure global metadata, contact details, and administrator credentials.</p>
            </div>

            <form onSubmit={handleSaveSettings} className="rounded-2xl border border-slate-800 bg-[#070b1e] p-6 sm:p-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={siteSettings.brandName}
                    onChange={(e) => setSiteSettings({ ...siteSettings, brandName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Brand Tagline</label>
                  <input
                    type="text"
                    value={siteSettings.brandTagline}
                    onChange={(e) => setSiteSettings({ ...siteSettings, brandTagline: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={siteSettings.headline}
                  onChange={(e) => setSiteSettings({ ...siteSettings, headline: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Supporting Proposition Text</label>
                <textarea
                  rows={2}
                  value={siteSettings.supportingText}
                  onChange={(e) => setSiteSettings({ ...siteSettings, supportingText: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Support Email</label>
                  <input
                    type="email"
                    value={siteSettings.supportEmail}
                    onChange={(e) => setSiteSettings({ ...siteSettings, supportEmail: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Headquarters</label>
                  <input
                    type="text"
                    value={siteSettings.headquarters}
                    onChange={(e) => setSiteSettings({ ...siteSettings, headquarters: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-lg shadow-sm cursor-pointer"
              >
                Save Site Settings
              </button>
            </form>

            {/* Change Admin Password */}
            <div className="rounded-2xl border border-slate-800 bg-[#070b1e] p-6 sm:p-8 space-y-4">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-400" />
                <span>Update Administrator Password</span>
              </h3>
              <form onSubmit={handleUpdatePassword} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">New Security Password</label>
                  <input
                    type="password"
                    placeholder="Enter new administrator password..."
                    value={newPasswordInput}
                    onChange={(e) => setNewPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#040714] border border-slate-800 text-xs text-white max-w-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer"
                >
                  Change Password
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 7: ACTIVITY LOGS */}
        {activeTab === 'logs' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-white">Administrative Activity Audit</h2>
              <p className="text-xs text-slate-400">Immutable trace of content edits, status updates, and deletions.</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#070b1e] overflow-hidden">
              <div className="divide-y divide-slate-800/60 text-xs">
                {activityLogs.map((log) => (
                  <div key={log.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div>
                      <div className="font-semibold text-white">{log.action}</div>
                      <div className="text-slate-400 text-[11px]">{log.details}</div>
                    </div>
                    <div className="text-right text-[11px] font-mono text-slate-500">
                      <div>{log.adminEmail}</div>
                      <div>{new Date(log.timestamp).toLocaleTimeString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* EDIT SERVICE MODAL */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#080d24] border border-slate-800 rounded-2xl p-6 max-w-2xl w-full my-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white">Edit Service Specifications</h3>
            <form onSubmit={handleSaveServiceModal} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingService.title}
                  onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Category</label>
                <select
                  value={editingService.category}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value as any })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                >
                  <option value="Website Development">Website Development</option>
                  <option value="AI & Intelligent Systems">AI & Intelligent Systems</option>
                  <option value="Mobile & Web Applications">Mobile & Web Applications</option>
                  <option value="Software & SaaS">Software & SaaS</option>
                  <option value="Digital Business Services">Digital Business Services</option>
                  <option value="Technology Support">Technology Support</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={editingService.shortDescription}
                  onChange={(e) => setEditingService({ ...editingService, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Full Description</label>
                <textarea
                  rows={4}
                  value={editingService.fullDescription}
                  onChange={(e) => setEditingService({ ...editingService, fullDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={editingService.published}
                    onChange={(e) => setEditingService({ ...editingService, published: e.target.checked })}
                  />
                  <span>Published on public site</span>
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={editingService.featured}
                    onChange={(e) => setEditingService({ ...editingService, featured: e.target.checked })}
                  />
                  <span>Featured on Home page</span>
                </label>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 rounded bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-cyan-600 text-white font-semibold"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#080d24] border border-slate-800 rounded-2xl p-6 max-w-2xl w-full my-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white">Edit Ecosystem Product</h3>
            <form onSubmit={handleSaveProductModal} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Product Name</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Status</label>
                  <select
                    value={editingProduct.status}
                    onChange={(e) => setEditingProduct({ ...editingProduct, status: e.target.value as any })}
                    className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                  >
                    <option value="In Development">In Development</option>
                    <option value="Beta">Beta</option>
                    <option value="Available">Available</option>
                    <option value="Discontinued">Discontinued</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Tagline</label>
                <input
                  type="text"
                  value={editingProduct.tagline}
                  onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Verified Download / Release URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={editingProduct.verifiedDownloadUrl || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, verifiedDownloadUrl: e.target.value || undefined })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
                <span className="text-[10px] text-slate-500">Only shown when a verified URL exists.</span>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-indigo-600 text-white font-semibold"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT PROJECT MODAL */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#080d24] border border-slate-800 rounded-2xl p-6 max-w-2xl w-full my-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white">Edit Case Study</h3>
            <form onSubmit={handleSaveProjectModal} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Client Profile</label>
                <input
                  type="text"
                  value={editingProject.clientType}
                  onChange={(e) => setEditingProject({ ...editingProject, clientType: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Summary</label>
                <textarea
                  rows={2}
                  value={editingProject.summary}
                  onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Full Narrative</label>
                <textarea
                  rows={4}
                  value={editingProject.description}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#040714] border border-slate-800 text-white"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 rounded bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-emerald-600 text-white font-semibold"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
