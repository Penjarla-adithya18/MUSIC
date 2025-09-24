'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Music, 
  Home, 
  Search, 
  Library, 
  Heart, 
  TrendingUp, 
  User,
  Upload,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const navigationItems = [
  { name: 'Explore', icon: Home, href: '/dashboard' },
  { name: 'Genres', icon: Search, href: '/dashboard/genres' },
  { name: 'Albums', icon: Library, href: '/dashboard/albums' },
  { name: 'Artist', icon: User, href: '/dashboard/artist' },
];

const libraryItems = [
  { name: 'Favourites', icon: Heart, href: '/dashboard/favourites' },
  { name: 'Popular', icon: TrendingUp, href: '/dashboard/popular' },
  { name: 'My Music', icon: Music, href: '/dashboard/my-music' },
  { name: 'Upload Track', icon: Upload, href: '/dashboard/upload' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const isActive = (href: string) => pathname === href;

  const NavItem = ({ item, onClick }: { item: any; onClick?: () => void }) => (
    <button
      onClick={() => {
        router.push(item.href);
        onClick?.();
      }}
      className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
        isActive(item.href)
          ? 'bg-purple-600 text-white'
          : 'text-purple-700 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-purple-800/50 hover:text-purple-900 dark:hover:text-white'
      }`}
    >
      <item.icon className="h-5 w-5" />
      <span className="font-medium">{item.name}</span>
    </button>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-purple-600 dark:bg-purple-600 text-white rounded-lg shadow-lg"
      >
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-80 bg-gradient-to-b from-purple-100 to-purple-50 dark:from-purple-900 dark:to-purple-800
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col h-screen
      `}>
        {/* Header */}
        <div className="flex items-center px-6 py-6 border-b border-purple-200 dark:border-purple-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-600 dark:bg-purple-600 rounded-full flex items-center justify-center">
              <Music className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-purple-900 dark:text-white">Musicall</span>
          </div>
        </div>

        {/* User Info */}
        <div className="px-6 py-4 border-b border-purple-200 dark:border-purple-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-600 dark:bg-purple-600 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-purple-700 dark:text-white font-medium">Hi</p>
              <p className="text-xl font-bold text-purple-900 dark:text-white">{user?.name || 'User'}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-6 py-6 space-y-8 overflow-y-auto">
          {/* Menu */}
          <div>
            <h3 className="text-purple-600 dark:text-purple-300 text-sm font-semibold mb-4 uppercase tracking-wider">
              Menu
            </h3>
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <NavItem 
                  key={item.name} 
                  item={item} 
                  onClick={() => setIsMobileMenuOpen(false)}
                />
              ))}
            </div>
          </div>

          {/* Library */}
          <div>
            <h3 className="text-purple-600 dark:text-purple-300 text-sm font-semibold mb-4 uppercase tracking-wider">
              Library
            </h3>
            <div className="space-y-2">
              {libraryItems.map((item) => (
                <NavItem 
                  key={item.name} 
                  item={item} 
                  onClick={() => setIsMobileMenuOpen(false)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="px-6 py-4 border-t border-purple-200 dark:border-purple-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-purple-700 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-purple-800/50 hover:text-purple-900 dark:hover:text-white rounded-lg transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}