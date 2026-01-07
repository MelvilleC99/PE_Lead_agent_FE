'use client';

import { useState } from 'react';
import { Home, Users, TrendingUp, MessageSquare, Calendar, Settings, FileText, X, Search, Bell, Briefcase, Mail } from 'lucide-react';
import Dashboard from '@/components/crm/dashboard';
import MandatesTab from '@/components/crm/mandates-tab';
import LeadsTab from '@/components/crm/leads-tab';
import DealsTab from '@/components/crm/deals-tab';
import MessagesTab from '@/components/crm/messages-tab';
import ViewingsTab from '@/components/crm/viewings-tab';
import TasksTab from '@/components/crm/tasks-tab';
import TemplatesTab from '@/components/crm/templates-tab';
import SchedulerTab from '@/components/crm/scheduler-tab';
import CanvassingPage from '@/app/canvassing/page';
import ContactsPage from '@/app/contacts/page';

export default function CRMApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [contactsFilter, setContactsFilter] = useState<'all' | 'seller' | 'buyer'>('all');

  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'canvassing', label: 'Canvassing', icon: Search },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'mandates', label: 'Mandates', icon: FileText },
    { id: 'leads', label: 'Leads', icon: TrendingUp },
    { id: 'deals', label: 'Deals', icon: Briefcase },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'campaigns', label: 'Campaigns', icon: Mail },
    { id: 'tasks', label: 'Tasks', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavigation = (tabId: string) => {
    setActiveTab(tabId);
    setDrawerOpen(false);
  };

  const handleNavigateToSellerLeads = () => {
    setContactsFilter('seller');
    setActiveTab('contacts');
  };

  const handleNavigateToBuyerLeads = () => {
    setContactsFilter('buyer');
    setActiveTab('contacts');
  };

  const getPageTitle = () => {
    const item = menuItems.find(m => m.id === activeTab);
    return item?.label || 'Dashboard';
  };

  // Pages that need Home button in header
  const pagesWithHomeButton = ['canvassing', 'contacts'];
  const showHomeButton = pagesWithHomeButton.includes(activeTab);

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Hamburger Menu Button */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-muted transition-colors"
            aria-label="Open menu"
          >
            <span className="w-5 h-0.5 bg-foreground rounded-full"></span>
            <span className="w-5 h-0.5 bg-foreground rounded-full"></span>
            <span className="w-5 h-0.5 bg-foreground rounded-full"></span>
          </button>

          {/* Page Title */}
          <h1 className="text-lg font-semibold">{getPageTitle()}</h1>

          {/* Right side: Home button or Notifications */}
          {showHomeButton ? (
            <button
              onClick={() => handleNavigation('dashboard')}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
              aria-label="Go to Home"
            >
              <Home size={20} />
            </button>
          ) : (
            <button
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors relative"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          )}
        </div>
      </header>

      {/* Slide-out Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Slide-out Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-card z-50 transform transition-transform duration-300 ease-out ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-bold">RealEstate CRM</h2>
          <button
            onClick={() => setDrawerOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
              AS
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">Agent Smith</p>
              <p className="text-xs text-muted-foreground truncate">agent@realestate.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <Dashboard 
            onNavigateToMandateLeads={handleNavigateToSellerLeads}
            onNavigateToSalesLeads={handleNavigateToBuyerLeads}
          />
        )}
        {activeTab === 'canvassing' && <CanvassingPage />}
        {activeTab === 'contacts' && <ContactsPage />}
        {activeTab === 'mandates' && <MandatesTab />}
        {activeTab === 'leads' && <LeadsTab />}
        {activeTab === 'deals' && <DealsTab />}
        {activeTab === 'messages' && <MessagesTab />}
        {activeTab === 'tasks' && <TasksTab />}
        
        {activeTab === 'campaigns' && (
          <div className="p-4">
            <div className="flex flex-col items-center justify-center h-64 bg-card rounded-xl border border-border">
              <Mail size={48} className="text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">Campaigns</h2>
              <p className="text-muted-foreground text-center px-4">Create and manage email & WhatsApp campaigns</p>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="p-4">
            <h2 className="text-2xl font-bold mb-6">Settings</h2>
            <div className="space-y-3">
              <button 
                onClick={() => handleNavigation('templates')} 
                className="w-full bg-card p-4 rounded-xl border border-border hover:border-primary/30 transition-colors text-left"
              >
                <h3 className="font-semibold mb-1">Message Templates</h3>
                <p className="text-sm text-muted-foreground">Create and manage reusable message templates</p>
              </button>
              <button 
                onClick={() => handleNavigation('scheduler')} 
                className="w-full bg-card p-4 rounded-xl border border-border hover:border-primary/30 transition-colors text-left"
              >
                <h3 className="font-semibold mb-1">Message Scheduler</h3>
                <p className="text-sm text-muted-foreground">View and schedule automated messages</p>
              </button>
              <div className="bg-card p-4 rounded-xl border border-border">
                <h3 className="font-semibold mb-1">Account Settings</h3>
                <p className="text-sm text-muted-foreground">Manage your profile and preferences</p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border">
                <h3 className="font-semibold mb-1">Import Leads</h3>
                <p className="text-sm text-muted-foreground">Bulk import leads from CSV or integrations</p>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'templates' && <TemplatesTab onBack={() => handleNavigation('settings')} />}
        {activeTab === 'scheduler' && <SchedulerTab onBack={() => handleNavigation('settings')} />}
      </main>
    </div>
  );
}
