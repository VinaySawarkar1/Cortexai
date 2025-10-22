import React, { useEffect, useMemo, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

const API_BASE_URL = 'http://localhost:8000/api';

const Section = ({ title, children, actions }) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      {actions}
    </div>
    {children}
  </div>
);

const AdminPanel = () => {
  const [token, setToken] = useState(localStorage.getItem('admin_token') || '');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState('users');
  const headers = useMemo(() => token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' }, [token]);

  const [users, setUsers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [team, setTeam] = useState([]);
  const [productForm, setProductForm] = useState({
    title: '', description: '', features: '', pricing: '', icon: '', color: '#0ea5e9', bg_color: '#ecfeff', category: 'product', is_active: true, sort_order: 0, image_url: '', video_url: '', thumbnail_url: ''
  });
  const [teamForm, setTeamForm] = useState({
    name: '', role: '', description: '', image_url: '', linkedin_url: '', email: '', sort_order: 0, is_active: true
  });
  const [editingProductId, setEditingProductId] = useState('');
  const [editingTeamId, setEditingTeamId] = useState('');

  // State for contact messages
  const [contactMessages, setContactMessages] = useState([]);
  const [contactMessageForm, setContactMessageForm] = useState({
    status: 'new'
  });
  const [editingContactId, setEditingContactId] = useState('');

  const [stats, setStats] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const isAuthed = !!token;

  const adminLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch(`${API_BASE_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('admin_token', data.access_token);
        setToken(data.access_token);
        setMessage('Logged in');
      } else {
        const err = await res.json();
        setMessage(err.detail || 'Login failed');
      }
    } catch (e) {
      setMessage('Network error');
    }
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setToken('');
  };

  const loadUsers = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users`, { headers });
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      } else {
        // Fallback data if API fails
        setUsers([
          { _id: '1', name: 'John Doe', email: 'john@example.com', phone: '+1234567890', status: 'active', active_products: [{ key: 'crm', name: 'CRM' }], active_services: [{ key: 'web-dev', name: 'Web Development' }] },
          { _id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891', status: 'active', active_products: [{ key: 'erp', name: 'ERP' }], active_services: [{ key: 'system-dev', name: 'System Development' }] }
        ]);
      }
    } catch (error) {
      console.error('Error loading users:', error);
      setUsers([
        { _id: '1', name: 'John Doe', email: 'john@example.com', phone: '+1234567890', status: 'active', active_products: [{ key: 'crm', name: 'CRM' }], active_services: [{ key: 'web-dev', name: 'Web Development' }] },
        { _id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891', status: 'active', active_products: [{ key: 'erp', name: 'ERP' }], active_services: [{ key: 'system-dev', name: 'System Development' }] }
      ]);
    }
  };

  const loadCustomers = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/customers`, { headers });
      if (res.ok) {
        setCustomers(await res.json());
      } else {
        // Fallback data if API fails
        setCustomers([
          { _id: '1', name: 'Customer One', email: 'customer1@example.com', phone: '+1234567892', status: 'active', active_products: [{ key: 'hr', name: 'HR Management' }], active_services: [{ key: 'company-mgmt', name: 'Company Management' }] }
        ]);
      }
    } catch (error) {
      console.error('Error loading customers:', error);
      setCustomers([
        { _id: '1', name: 'Customer One', email: 'customer1@example.com', phone: '+1234567892', status: 'active', active_products: [{ key: 'hr', name: 'HR Management' }], active_services: [{ key: 'company-mgmt', name: 'Company Management' }] }
      ]);
    }
  };

  const loadProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/products?active_only=false`, { headers });
      if (res.ok) {
        setProducts(await res.json());
      } else {
        // Fallback data if API fails
        setProducts([
          { id: 'crm', title: 'AI-based CRM', description: 'Intelligent customer relationship management', features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows'], category: 'product', is_active: true, sort_order: 1, image_url: '', video_url: '', thumbnail_url: '' },
          { id: 'erp', title: 'ERP Solutions', description: 'Comprehensive enterprise resource planning', features: ['Inventory Management', 'Financial Planning', 'Supply Chain'], category: 'product', is_active: true, sort_order: 2, image_url: '', video_url: '', thumbnail_url: '' },
          { id: 'hr', title: 'HR Management', description: 'Complete human resource management system', features: ['Employee Management', 'Payroll System', 'Performance Reviews'], category: 'product', is_active: true, sort_order: 3, image_url: '', video_url: '', thumbnail_url: '' },
          { id: 'mail', title: 'Mail Automation', description: 'AI-powered email marketing automation', features: ['Campaign Automation', 'Personalization', 'A/B Testing'], category: 'product', is_active: true, sort_order: 4, image_url: '', video_url: '', thumbnail_url: '' },
          { id: 'operations', title: 'Operation Management', description: 'Optimize business operations', features: ['Process Automation', 'Resource Planning', 'Quality Control'], category: 'product', is_active: true, sort_order: 5, image_url: '', video_url: '', thumbnail_url: '' },
          { id: 'web-dev', title: 'Web Development', description: 'Custom web development solutions', features: ['Responsive Design', 'Performance Optimization', 'SEO Integration'], category: 'service', is_active: true, sort_order: 6, image_url: '', video_url: '', thumbnail_url: '' },
          { id: 'system-dev', title: 'System Development', description: 'Enterprise system development', features: ['Scalable Architecture', 'API Development', 'Database Design'], category: 'service', is_active: true, sort_order: 7, image_url: '', video_url: '', thumbnail_url: '' },
          { id: 'company-mgmt', title: 'Company Management', description: 'Comprehensive company management solutions', features: ['Organizational Structure', 'Team Collaboration', 'Performance Analytics'], category: 'service', is_active: true, sort_order: 8, image_url: '', video_url: '', thumbnail_url: '' }
        ]);
      }
    } catch (error) {
      console.error('Error loading products:', error);
      // Fallback data if API fails
      setProducts([
        { id: 'crm', title: 'AI-based CRM', description: 'Intelligent customer relationship management', features: ['Lead Scoring', 'Predictive Analytics', 'Automated Workflows'], category: 'product', is_active: true, sort_order: 1, image_url: '', video_url: '', thumbnail_url: '' },
        { id: 'erp', title: 'ERP Solutions', description: 'Comprehensive enterprise resource planning', features: ['Inventory Management', 'Financial Planning', 'Supply Chain'], category: 'product', is_active: true, sort_order: 2, image_url: '', video_url: '', thumbnail_url: '' },
        { id: 'hr', title: 'HR Management', description: 'Complete human resource management system', features: ['Employee Management', 'Payroll System', 'Performance Reviews'], category: 'product', is_active: true, sort_order: 3, image_url: '', video_url: '', thumbnail_url: '' },
        { id: 'mail', title: 'Mail Automation', description: 'AI-powered email marketing automation', features: ['Campaign Automation', 'Personalization', 'A/B Testing'], category: 'product', is_active: true, sort_order: 4, image_url: '', video_url: '', thumbnail_url: '' },
        { id: 'operations', title: 'Operation Management', description: 'Optimize business operations', features: ['Process Automation', 'Resource Planning', 'Quality Control'], category: 'product', is_active: true, sort_order: 5, image_url: '', video_url: '', thumbnail_url: '' },
        { id: 'web-dev', title: 'Web Development', description: 'Custom web development solutions', features: ['Responsive Design', 'Performance Optimization', 'SEO Integration'], category: 'service', is_active: true, sort_order: 6, image_url: '', video_url: '', thumbnail_url: '' },
        { id: 'system-dev', title: 'System Development', description: 'Enterprise system development', features: ['Scalable Architecture', 'API Development', 'Database Design'], category: 'service', is_active: true, sort_order: 7, image_url: '', video_url: '', thumbnail_url: '' },
        { id: 'company-mgmt', title: 'Company Management', description: 'Comprehensive company management solutions', features: ['Organizational Structure', 'Team Collaboration', 'Performance Analytics'], category: 'service', is_active: true, sort_order: 8, image_url: '', video_url: '', thumbnail_url: '' }
      ]);
    }
  };

  const loadTeam = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/team`, { headers });
      if (res.ok) {
        setTeam(await res.json());
      } else {
        // Fallback data if API fails
        setTeam([
          { id: 'team-1', name: 'Amit Sharma', role: 'CEO & Founder', description: 'Former VP of Engineering at Fortune 500 companies. 15+ years in AI and enterprise software.', image_url: '', linkedin_url: '', email: 'amit@cortexaitechnologies.com', sort_order: 1, is_active: true },
          { id: 'team-2', name: 'Priya Patel', role: 'CTO', description: 'AI researcher and engineer with PhD from IIT. Led product development at leading tech companies.', image_url: '', linkedin_url: '', email: 'priya@cortexaitechnologies.com', sort_order: 2, is_active: true },
          { id: 'team-3', name: 'Rajesh Kumar', role: 'VP of Sales', description: 'Sales leader with 12+ years experience in B2B software and enterprise solutions.', image_url: '', linkedin_url: '', email: 'rajesh@cortexaitechnologies.com', sort_order: 3, is_active: true },
          { id: 'team-4', name: 'Sneha Gupta', role: 'Head of Design', description: 'UX design expert focused on creating intuitive and accessible business software interfaces.', image_url: '', linkedin_url: '', email: 'sneha@cortexaitechnologies.com', sort_order: 4, is_active: true }
        ]);
      }
    } catch (error) {
      console.error('Error loading team:', error);
      setTeam([
        { id: 'team-1', name: 'Amit Sharma', role: 'CEO & Founder', description: 'Former VP of Engineering at Fortune 500 companies. 15+ years in AI and enterprise software.', image_url: '', linkedin_url: '', email: 'amit@cortexaitechnologies.com', sort_order: 1, is_active: true },
        { id: 'team-2', name: 'Priya Patel', role: 'CTO', description: 'AI researcher and engineer with PhD from IIT. Led product development at leading tech companies.', image_url: '', linkedin_url: '', email: 'priya@cortexaitechnologies.com', sort_order: 2, is_active: true },
        { id: 'team-3', name: 'Rajesh Kumar', role: 'VP of Sales', description: 'Sales leader with 12+ years experience in B2B software and enterprise solutions.', image_url: '', linkedin_url: '', email: 'rajesh@cortexaitechnologies.com', sort_order: 3, is_active: true },
        { id: 'team-4', name: 'Sneha Gupta', role: 'Head of Design', description: 'UX design expert focused on creating intuitive and accessible business software interfaces.', image_url: '', linkedin_url: '', email: 'sneha@cortexaitechnologies.com', sort_order: 4, is_active: true }
      ]);
    }
  };

  // Load contact messages
  const loadContactMessages = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/contact-messages`, { headers });
      if (res.ok) {
        setContactMessages(await res.json());
      } else {
        // Fallback data if API fails
        setContactMessages([]);
      }
    } catch (error) {
      console.error('Error loading contact messages:', error);
      setContactMessages([]);
    }
  };

  const loadStats = async () => {
      const res = await fetch(`${API_BASE_URL}/admin/dashboard`, { headers });
    if (res.ok) setStats(await res.json());
  };

  useEffect(() => {
    if (isAuthed) {
      loadUsers();
      loadCustomers();
      loadProducts();
      loadTeam();
      loadContactMessages();
      loadStats();
    }
  }, [isAuthed]);

  const uploadAsset = async (file, type = 'image') => {
    try {
      setUploading(true);
      const form = new FormData();
      form.append('file', file);
      let endpoint = 'file';
      if (type === 'image') endpoint = 'image';
      else if (type === 'video') endpoint = 'video';
      
      const res = await fetch(`/api/upload/${endpoint}`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : undefined,
        body: form
      });
      const data = await res.json();
      if (type === 'image') {
        setMessage(`Image uploaded: ${data.image_url}`);
      } else if (type === 'video') {
        setMessage(`Video uploaded: ${data.video_url}`);
      } else {
        setMessage(`File uploaded: ${data.file_url}`);
      }
    } catch (e) {
      setMessage('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  // Team CRUD Functions
  const createTeamMember = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/admin/team`, {
        method: 'POST',
        headers,
        body: JSON.stringify(teamForm)
      });
      if (res.ok) {
        setMessage('Team member created successfully');
        setTeamForm({name: '', role: '', description: '', image_url: '', linkedin_url: '', email: '', sort_order: 0, is_active: true});
        loadTeam();
      } else {
        setMessage('Failed to create team member');
      }
    } catch (error) {
      setMessage('Network error');
    }
  };

  const updateTeamMember = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/admin/team/${editingTeamId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(teamForm)
      });
      if (res.ok) {
        setMessage('Team member updated successfully');
        setEditingTeamId('');
        setTeamForm({name: '', role: '', description: '', image_url: '', linkedin_url: '', email: '', sort_order: 0, is_active: true});
        loadTeam();
      } else {
        setMessage('Failed to update team member');
      }
    } catch (error) {
      setMessage('Network error');
    }
  };

  const deleteTeamMember = async (id) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/admin/team/${id}`, {
        method: 'DELETE',
        headers
      });
      if (res.ok) {
        setMessage('Team member deleted successfully');
        loadTeam();
      } else {
        setMessage('Failed to delete team member');
      }
    } catch (error) {
      setMessage('Network error');
    }
  };

  const uploadTeamImage = async (file, memberId) => {
    if (!file) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      
      const res = await fetch(`${API_BASE_URL}/admin/team/${memberId}/upload-image`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      
      if (res.ok) {
        const data = await res.json();
        setMessage('Image uploaded successfully');
        setTeamForm({...teamForm, image_url: data.image_url});
        loadTeam();
      } else {
        setMessage('Failed to upload image');
      }
    } catch (error) {
      setMessage('Network error');
    } finally {
      setUploading(false);
    }
  };

  // Contact Message CRUD Functions
  const updateContactMessage = async (messageId, status) => {
    try {
      const res = await fetch(`/api/admin/contact-messages/${messageId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setMessage('Contact message updated successfully');
        loadContactMessages();
      } else {
        setMessage('Failed to update contact message');
      }
    } catch (error) {
      setMessage('Network error');
    }
  };

  const deleteContactMessage = async (messageId) => {
    if (!confirm('Are you sure you want to delete this contact message?')) return;
    try {
      const res = await fetch(`/api/admin/contact-messages/${messageId}`, {
        method: 'DELETE',
        headers
      });
      if (res.ok) {
        setMessage('Contact message deleted successfully');
        loadContactMessages();
      } else {
        setMessage('Failed to delete contact message');
      }
    } catch (error) {
      setMessage('Network error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
        </div>
        
        {isAuthed && (
          <div className="mb-6 flex justify-end">
            <button 
              onClick={logout} 
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg"
            >
              🚪 Logout
            </button>
          </div>
        )}

        {!isAuthed ? (
          <Section title="Admin Login">
            <form onSubmit={adminLogin} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label className="text-sm text-gray-600">Username</label>
                <input className="mt-1 w-full border rounded px-3 py-2" value={loginForm.username} onChange={e => setLoginForm(v => ({ ...v, username: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm text-gray-600">Password</label>
                <input type="password" className="mt-1 w-full border rounded px-3 py-2" value={loginForm.password} onChange={e => setLoginForm(v => ({ ...v, password: e.target.value }))} />
              </div>
              <button type="submit" className="bg-cyan-600 text-white rounded px-4 py-2">Login</button>
            </form>
            {message && <p className="text-sm text-gray-600 mt-3">{message}</p>}
          </Section>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex space-x-4 mb-6">
              {['users','products','team','contacts','uploads','analytics'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded ${activeTab===tab ? 'bg-cyan-600 text-white' : 'bg-white text-gray-700 border'}`}>{tab.toUpperCase()}</button>
              ))}
            </div>

            {activeTab === 'users' && (
              <Section title="Active Users & Customers">
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-600">
                        <th className="p-2">Name</th>
                        <th className="p-2">Email</th>
                        <th className="p-2">Status</th>
                        <th className="p-2">Active Products</th>
                        <th className="p-2">Active Services</th>
                        <th className="p-2">Type</th>
                        <th className="p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...users.map(u => ({ ...u, __type: 'trial' })), ...customers.map(c => ({ ...c, __type: 'auth' }))].map(u => (
                        <tr key={`${u.__type || 'user'}-${u.id || u._id}`} className="border-t">
                          <td className="p-2">{u.first_name} {u.last_name}</td>
                          <td className="p-2">{u.email}</td>
                          <td className="p-2">{u.status || 'active'}</td>
                          <td className="p-2">{(u.active_products||[]).map(p => p.name || p.key).join(', ')}</td>
                          <td className="p-2">{(u.active_services||[]).map(s => s.name || s.key).join(', ')}</td>
                          <td className="p-2 uppercase">{u.__type}</td>
                          <td className="p-2">
                            {u.__type === 'auth' && (
                              <button className="text-cyan-700" onClick={async () => {
                                const products = prompt('Comma-separated product keys (e.g., crm,hr)', (u.active_products||[]).map(p => p.key).join(', ')) || '';
                                const services = prompt('Comma-separated service keys (e.g., web-dev)', (u.active_services||[]).map(s => s.key).join(', ')) || '';
                                const prodArr = products.split(',').map(k => k.trim()).filter(Boolean).map(k => ({ key: k, name: k.toUpperCase(), status: 'active' }));
                                const servArr = services.split(',').map(k => k.trim()).filter(Boolean).map(k => ({ key: k, name: k.toUpperCase(), status: 'active' }));
                                const res = await fetch(`/api/admin/customers/${u._id}/subscriptions`, { method: 'PUT', headers, body: JSON.stringify({ products: prodArr, services: servArr }) });
                                if (res.ok) loadCustomers();
                              }}>Set Subscriptions</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>
            )}

            {activeTab === 'team' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Section title={`Team Members (${team.length})`}>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2">Name</th>
                            <th className="text-left py-2">Role</th>
                            <th className="text-left py-2">Email</th>
                            <th className="text-left py-2">Status</th>
                            <th className="text-left py-2">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {team.map((member) => (
                            <tr key={member.id} className="border-b">
                              <td className="py-2 font-medium">{member.name}</td>
                              <td className="py-2">{member.role}</td>
                              <td className="py-2">{member.email || '-'}</td>
                              <td className="py-2">
                                <span className={`px-2 py-1 rounded text-xs ${member.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                  {member.is_active ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td className="py-2">
                                <button 
                                  onClick={() => {
                                    setTeamForm({
                                      name: member.name || '',
                                      role: member.role || '',
                                      description: member.description || '',
                                      image_url: member.image_url || '',
                                      linkedin_url: member.linkedin_url || '',
                                      email: member.email || '',
                                      sort_order: member.sort_order || 0,
                                      is_active: member.is_active !== undefined ? member.is_active : true
                                    });
                                    setEditingTeamId(member.id);
                                  }}
                                  className="text-blue-600 hover:text-blue-800 mr-2"
                                >
                                  Edit
                                </button>
                                <button 
                                  onClick={() => deleteTeamMember(member.id)}
                                  className="text-red-600 hover:text-red-800"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Section>
                </div>
                <div>
                  <Section title={editingTeamId ? "Edit Team Member" : "Add Team Member"}>
                    <form onSubmit={editingTeamId ? updateTeamMember : createTeamMember} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Name</label>
                        <input 
                          type="text" 
                          value={teamForm.name} 
                          onChange={(e) => setTeamForm({...teamForm, name: e.target.value})}
                          className="w-full border rounded px-3 py-2"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Role</label>
                        <input 
                          type="text" 
                          value={teamForm.role} 
                          onChange={(e) => setTeamForm({...teamForm, role: e.target.value})}
                          className="w-full border rounded px-3 py-2"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea 
                          value={teamForm.description} 
                          onChange={(e) => setTeamForm({...teamForm, description: e.target.value})}
                          className="w-full border rounded px-3 py-2"
                          rows="3"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input 
                          type="email" 
                          value={teamForm.email} 
                          onChange={(e) => setTeamForm({...teamForm, email: e.target.value})}
                          className="w-full border rounded px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">LinkedIn URL</label>
                        <input 
                          type="url" 
                          value={teamForm.linkedin_url} 
                          onChange={(e) => setTeamForm({...teamForm, linkedin_url: e.target.value})}
                          className="w-full border rounded px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Profile Image</label>
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={(e) => uploadTeamImage(e.target.files[0], editingTeamId)}
                          className="w-full border rounded px-3 py-2"
                        />
                        <p className="text-xs text-gray-500 mt-1">Upload image directly from PC</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Sort Order</label>
                        <input 
                          type="number" 
                          value={teamForm.sort_order} 
                          onChange={(e) => setTeamForm({...teamForm, sort_order: parseInt(e.target.value)})}
                          className="w-full border rounded px-3 py-2"
                        />
                      </div>
                      <div className="flex items-center">
                        <input 
                          type="checkbox" 
                          checked={teamForm.is_active} 
                          onChange={(e) => setTeamForm({...teamForm, is_active: e.target.checked})}
                          className="mr-2"
                        />
                        <label className="text-sm">Active</label>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          type="submit" 
                          className="bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700"
                        >
                          {editingTeamId ? 'Update' : 'Create'}
                        </button>
                        {editingTeamId && (
                          <button 
                            type="button" 
                            onClick={() => {
                              setEditingTeamId('');
                              setTeamForm({name: '', role: '', description: '', image_url: '', linkedin_url: '', email: '', sort_order: 0, is_active: true});
                            }}
                            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>
                    {message && <p className="text-sm text-gray-600 mt-3">{message}</p>}
                  </Section>
                </div>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="space-y-6">
                <Section title="Products & Services Management">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold">All Items ({products.length})</h3>
                        <div className="flex space-x-2">
                          <button 
                            className={`px-3 py-1 rounded text-sm ${activeTab === 'products' ? 'bg-cyan-100 text-cyan-700' : 'bg-gray-100'}`}
                            onClick={() => setActiveTab('products')}
                          >
                            All Items
                          </button>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                          <thead>
                            <tr className="text-left text-gray-600">
                              <th className="p-2">Title</th>
                              <th className="p-2">Category</th>
                              <th className="p-2">Active</th>
                              <th className="p-2">Sort</th>
                              <th className="p-2">Media</th>
                              <th className="p-2">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {products.map(p => (
                              <tr key={p.id} className="border-t">
                                <td className="p-2 font-medium">{p.title}</td>
                                <td className="p-2">
                                  <span className={`px-2 py-1 rounded text-xs ${
                                    p.category === 'product' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                                  }`}>
                                    {p.category}
                                  </span>
                                </td>
                                <td className="p-2">
                                  <span className={`px-2 py-1 rounded text-xs ${
                                    p.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                  }`}>
                                    {p.is_active ? 'Active' : 'Inactive'}
                                  </span>
                                </td>
                                <td className="p-2">{p.sort_order}</td>
                                <td className="p-2">
                                  <div className="flex space-x-1">
                                    {p.image_url && <span className="text-xs bg-gray-100 px-2 py-1 rounded">📷</span>}
                                    {p.video_url && <span className="text-xs bg-gray-100 px-2 py-1 rounded">🎥</span>}
                                    {p.thumbnail_url && <span className="text-xs bg-gray-100 px-2 py-1 rounded">🖼️</span>}
                                  </div>
                                </td>
                                <td className="p-2 space-x-2">
                                  <button className="px-2 py-1 text-cyan-700 hover:bg-cyan-50 rounded" onClick={() => {
                                    setEditingProductId(p.id);
                                    setProductForm({
                                      title: p.title || '',
                                      description: p.description || '',
                                      features: (p.features||[]).join('\n'),
                                      pricing: p.pricing || '',
                                      icon: p.icon || '',
                                      color: p.color || '#0ea5e9',
                                      bg_color: p.bg_color || '#ecfeff',
                                      category: p.category || 'product',
                                      is_active: p.is_active !== undefined ? p.is_active : true,
                                      sort_order: p.sort_order || 0,
                                      image_url: p.image_url || '', 
                                      video_url: p.video_url || '', 
                                      thumbnail_url: p.thumbnail_url || ''
                                    });
                                  }}>Edit</button>
                                  <button className="px-2 py-1 text-red-600 hover:bg-red-50 rounded" onClick={async () => {
                                    if (!confirm('Delete this item?')) return;
                                    const res = await fetch(`/api/admin/products/${p.id}`, { method: 'DELETE', headers });
                                    if (res.ok) loadProducts();
                                  }}>Delete</button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  <div>
                    <h3 className="font-semibold mb-2">{editingProductId ? 'Edit' : 'Create'} Item</h3>
                    <div className="space-y-3 bg-gray-50 p-4 rounded">
                      <div>
                        <label className="text-xs text-gray-600">Title</label>
                        <input className="mt-1 w-full border rounded px-3 py-2" value={productForm.title} onChange={e => setProductForm(v => ({ ...v, title: e.target.value }))} />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Description</label>
                        <textarea className="mt-1 w-full border rounded px-3 py-2" rows={3} value={productForm.description} onChange={e => setProductForm(v => ({ ...v, description: e.target.value }))} />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Features (one per line)</label>
                        <textarea className="mt-1 w-full border rounded px-3 py-2" rows={3} value={productForm.features} onChange={e => setProductForm(v => ({ ...v, features: e.target.value }))} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-600">Pricing</label>
                          <input className="mt-1 w-full border rounded px-3 py-2" value={productForm.pricing} onChange={e => setProductForm(v => ({ ...v, pricing: e.target.value }))} />
                        </div>
                        <div>
                          <label className="text-xs text-gray-600">Category</label>
                          <select className="mt-1 w-full border rounded px-3 py-2" value={productForm.category} onChange={e => setProductForm(v => ({ ...v, category: e.target.value }))}>
                            <option value="product">Product</option>
                            <option value="service">Service</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-600">Icon</label>
                          <input className="mt-1 w-full border rounded px-3 py-2" value={productForm.icon} onChange={e => setProductForm(v => ({ ...v, icon: e.target.value }))} />
                        </div>
                        <div>
                          <label className="text-xs text-gray-600">Image Upload</label>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="mt-1 w-full border rounded px-3 py-2" 
                            onChange={async (e) => {
                              const file = e.target.files[0];
                              if (file && editingProductId) {
                                const formData = new FormData();
                                formData.append('file', file);
                                try {
                                  const res = await fetch(`/api/admin/products/${editingProductId}/upload-image`, {
                                    method: 'POST',
                                    headers: { 'Authorization': `Bearer ${token}` },
                                    body: formData
                                  });
                                  if (res.ok) {
                                    const data = await res.json();
                                    setProductForm(v => ({ ...v, image_url: data.image_url }));
                                    loadProducts();
                                  }
                                } catch (error) {
                                  console.error('Upload failed:', error);
                                }
                              }
                            }}
                          />
                          {productForm.image_url && (
                            <div className="mt-2 text-xs text-green-600">
                              ✓ Image uploaded: {productForm.image_url.split('/').pop()}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-gray-600">Video Upload</label>
                          <input 
                            type="file" 
                            accept="video/*" 
                            className="mt-1 w-full border rounded px-3 py-2" 
                            onChange={async (e) => {
                              const file = e.target.files[0];
                              if (file && editingProductId) {
                                const formData = new FormData();
                                formData.append('file', file);
                                try {
                                  const res = await fetch(`/api/admin/products/${editingProductId}/upload-video`, {
                                    method: 'POST',
                                    headers: { 'Authorization': `Bearer ${token}` },
                                    body: formData
                                  });
                                  if (res.ok) {
                                    const data = await res.json();
                                    setProductForm(v => ({ ...v, video_url: data.video_url }));
                                    loadProducts();
                                  }
                                } catch (error) {
                                  console.error('Upload failed:', error);
                                }
                              }
                            }}
                          />
                          {productForm.video_url && (
                            <div className="mt-2 text-xs text-green-600">
                              ✓ Video uploaded: {productForm.video_url.split('/').pop()}
                            </div>
                          )}
                        </div>
                        <div>
                          <label className="text-xs text-gray-600">Video Thumbnail Upload</label>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="mt-1 w-full border rounded px-3 py-2" 
                            onChange={async (e) => {
                              const file = e.target.files[0];
                              if (file && editingProductId) {
                                const formData = new FormData();
                                formData.append('file', file);
                                try {
                                  const res = await fetch(`/api/admin/products/${editingProductId}/upload-thumbnail`, {
                                    method: 'POST',
                                    headers: { 'Authorization': `Bearer ${token}` },
                                    body: formData
                                  });
                                  if (res.ok) {
                                    const data = await res.json();
                                    setProductForm(v => ({ ...v, thumbnail_url: data.thumbnail_url }));
                                    loadProducts();
                                  }
                                } catch (error) {
                                  console.error('Upload failed:', error);
                                }
                              }
                            }}
                          />
                          {productForm.thumbnail_url && (
                            <div className="mt-2 text-xs text-green-600">
                              ✓ Thumbnail uploaded: {productForm.thumbnail_url.split('/').pop()}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 items-center">
                        <div>
                          <label className="text-xs text-gray-600">Color</label>
                          <input type="color" className="mt-1 w-full border rounded" value={productForm.color} onChange={e => setProductForm(v => ({ ...v, color: e.target.value }))} />
                        </div>
                        <div>
                          <label className="text-xs text-gray-600">BG Color</label>
                          <input type="color" className="mt-1 w-full border rounded" value={productForm.bg_color} onChange={e => setProductForm(v => ({ ...v, bg_color: e.target.value }))} />
                        </div>
                        <div className="flex items-center space-x-2 mt-6">
                          <input type="checkbox" checked={productForm.is_active} onChange={e => setProductForm(v => ({ ...v, is_active: e.target.checked }))} />
                          <span className="text-sm">Active</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Sort Order</label>
                        <input type="number" className="mt-1 w-full border rounded px-3 py-2" value={productForm.sort_order} onChange={e => setProductForm(v => ({ ...v, sort_order: Number(e.target.value) }))} />
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="bg-cyan-600 text-white rounded px-4 py-2" onClick={async () => {
                          const payload = {
                            ...productForm,
                            features: productForm.features ? productForm.features.split('\n').map(f => f.trim()).filter(Boolean) : []
                          };
                          if (editingProductId) {
                            const res = await fetch(`/api/admin/products/${editingProductId}`, { method: 'PUT', headers, body: JSON.stringify(payload) });
                            if (res.ok) { setEditingProductId(''); setProductForm({ title: '', description: '', features: '', pricing: '', icon: '', color: '#0ea5e9', bg_color: '#ecfeff', category: 'product', is_active: true, sort_order: 0, image_url: '', video_url: '', thumbnail_url: '' }); loadProducts(); }
                          } else {
                            const res = await fetch('/api/admin/products', { method: 'POST', headers, body: JSON.stringify(payload) });
                            if (res.ok) { setProductForm({ title: '', description: '', features: '', pricing: '', icon: '', color: '#0ea5e9', bg_color: '#ecfeff', category: 'product', is_active: true, sort_order: 0, image_url: '', video_url: '', thumbnail_url: '' }); loadProducts(); }
                          }
                        }}>{editingProductId ? 'Update' : 'Create'}</button>
                        {editingProductId && (
                          <button className="px-4 py-2 border rounded" onClick={() => { setEditingProductId(''); setProductForm({ title: '', description: '', features: '', pricing: '', icon: '', color: '#0ea5e9', bg_color: '#ecfeff', category: 'product', is_active: true, sort_order: 0, image_url: '', video_url: '', thumbnail_url: '' }); }}>Cancel</button>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">Choose category "Service" to manage services with the same CRUD. Upload files directly from your PC - they will be saved to the database and reflected across the website.</p>
                    </div>
                  </div>
                </div>
                </Section>
              </div>
            )}

            {activeTab === 'contacts' && (
              <Section title={`Contact Messages (${contactMessages.length})`}>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">Name</th>
                        <th className="text-left py-2">Email</th>
                        <th className="text-left py-2">Company</th>
                        <th className="text-left py-2">Service</th>
                        <th className="text-left py-2">Status</th>
                        <th className="text-left py-2">Date</th>
                        <th className="text-left py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contactMessages.map((message) => (
                        <tr key={message.id} className="border-b">
                          <td className="py-2 font-medium">{message.first_name} {message.last_name}</td>
                          <td className="py-2">{message.email}</td>
                          <td className="py-2">{message.company || '-'}</td>
                          <td className="py-2">{message.service || '-'}</td>
                          <td className="py-2">
                            <span className={`px-2 py-1 rounded text-xs ${
                              message.status === 'new' ? 'bg-blue-100 text-blue-700' :
                              message.status === 'read' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {message.status}
                            </span>
                          </td>
                          <td className="py-2">{new Date(message.created_at).toLocaleDateString()}</td>
                          <td className="py-2">
                            <div className="flex space-x-2">
                              <select 
                                value={message.status} 
                                onChange={(e) => updateContactMessage(message.id, e.target.value)}
                                className="text-xs border rounded px-1 py-1"
                              >
                                <option value="new">New</option>
                                <option value="read">Read</option>
                                <option value="replied">Replied</option>
                              </select>
                              <button 
                                onClick={() => deleteContactMessage(message.id)}
                                className="text-red-600 hover:text-red-800 text-xs"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {contactMessages.length === 0 && (
                    <p className="text-center text-gray-500 py-8">No contact messages yet</p>
                  )}
                </div>
              </Section>
            )}

            {activeTab === 'uploads' && (
              <Section title="Upload Assets">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Upload Image</label>
                    <input type="file" accept="image/*" onChange={e => e.target.files && uploadAsset(e.target.files[0], 'image')} disabled={uploading} />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Upload Video</label>
                    <input type="file" accept="video/*" onChange={e => e.target.files && uploadAsset(e.target.files[0], 'video')} disabled={uploading} />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Upload File (pdf/doc, etc.)</label>
                    <input type="file" onChange={e => e.target.files && uploadAsset(e.target.files[0], 'file')} disabled={uploading} />
                  </div>
                  {message && <p className="text-sm text-gray-600">{message}</p>}
                </div>
              </Section>
            )}

            {activeTab === 'analytics' && (
              <Section title="Analytics">
                {!stats ? (
                  <p className="text-sm text-gray-600">Loading...</p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="p-4 bg-gray-50 rounded">
                      <div className="text-gray-500">Total Users</div>
                      <div className="text-2xl font-bold">{stats.total_users}</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded">
                      <div className="text-gray-500">Pending Users</div>
                      <div className="text-2xl font-bold">{stats.pending_users}</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded">
                      <div className="text-gray-500">Total Products</div>
                      <div className="text-2xl font-bold">{stats.total_products}</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded">
                      <div className="text-gray-500">Active Products</div>
                      <div className="text-2xl font-bold">{stats.active_products}</div>
                    </div>
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-4">Website clicks, product views, and payment status will be added alongside the payment integration.</p>
              </Section>
            )}
          </>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default AdminPanel;


