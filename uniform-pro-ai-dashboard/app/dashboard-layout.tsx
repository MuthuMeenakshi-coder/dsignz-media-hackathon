'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  BarChart3, 
  LayoutDashboard, 
  FileText, 
  TrendingUp, 
  Settings,
  LogOut,
  Menu,
  Search,
  Bell,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Historical Data',
    href: '/dashboard/historical',
    icon: FileText,
  },
  {
    name: 'Data Input',
    href: '/dashboard/data-input',
    icon: BarChart3,
  },
  {
    name: 'Predictions',
    href: '/dashboard/predictions',
    icon: TrendingUp,
  },
  {
    name: 'Analysis',
    href: '/dashboard/analysis',
    icon: BarChart3,
  },
  {
    name: 'Smart Advisor',
    href: '/dashboard/advisor',
    icon: TrendingUp,
  },
];

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    // Implement logout functionality
    if (confirm('Are you sure you want to logout?')) {
      // Clear any stored auth tokens
      localStorage.removeItem('auth_token');
      // Redirect to home page
      router.push('/');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Implement search functionality
      alert(`Searching for: ${searchQuery}`);
      // You can implement actual search logic here
    }
  };

  const handleNotifications = () => {
    // Implement notifications functionality
    alert('Notifications feature coming soon!');
  };

  const handleProfile = () => {
    // Implement profile functionality
    alert('Profile settings coming soon!');
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`bg-sidebar text-sidebar-foreground transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } border-r border-sidebar-border flex flex-col`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <div className={`flex items-center gap-2 ${!sidebarOpen && 'justify-center w-full'}`}>
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">U</span>
            </div>
            {sidebarOpen && <span className="font-semibold text-sm">UniformPro AI</span>}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/20'
                }`}
              >
                <Icon className="w-5 h-5" />
                {sidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-sidebar-border space-y-2">
          <Link
            href="/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/20 transition-colors"
          >
            <Settings className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm font-medium">Settings</span>}
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-8 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>

          <div className="flex items-center gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-input border border-border rounded-lg px-4 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button 
                type="submit"
                className="text-foreground hover:text-primary transition-colors ml-2"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>

            {/* Notifications */}
            <button 
              onClick={handleNotifications}
              className="text-foreground hover:text-primary transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                3
              </span>
            </button>

            {/* Profile */}
            <button 
              onClick={handleProfile}
              className="text-foreground hover:text-primary transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;