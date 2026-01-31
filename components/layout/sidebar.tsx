'use client';

'use client';

import React, { useState, useCallback, memo, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  MapIcon,
  Gamepad2Icon,
  UsersIcon,
  BriefcaseIcon,
  TrophyIcon,
  UserIcon,
  SettingsIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
  TrendingUpIcon,
  BookOpenIcon,
  MessageSquareIcon,
  XIcon,
  MenuIcon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: number;
}

interface SidebarProps {
  initialCollapsed?: boolean;
}

const Sidebar = memo(function Sidebar({ 
  initialCollapsed = false 
}: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userXp] = useState(1250);
  const [userLevel] = useState(12);

  const navigationItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, href: '/dashboard' },
    { id: 'progress-map', label: 'Progress Map', icon: MapIcon, href: '/progress-map', badge: 3 },
    { id: 'minigames', label: 'Minigames', icon: Gamepad2Icon, href: '/minigames', badge: 5 },
    { id: 'simulators', label: 'Simulators', icon: UsersIcon, href: '/simulators' },
    { id: 'mentorship', label: 'Mentorship', icon: MessageSquareIcon, href: '/mentorship' },
    { id: 'toolkit', label: 'Toolkit', icon: BriefcaseIcon, href: '/toolkit' },
    { id: 'community', label: 'Community', icon: UsersIcon, href: '/community' },
    { id: 'portfolio', label: 'Portfolio', icon: TrophyIcon, href: '/portfolio' },
    { id: 'profile', label: 'Profile', icon: UserIcon, href: '/profile' },
    { id: 'settings', label: 'Settings', icon: SettingsIcon, href: '/settings' },
  ];

  const toggleSidebar = useCallback(() => {
    setCollapsed(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  const renderNavItem = (item: NavItem) => {
    const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
    const Icon = item.icon;
    
    return (
      <li key={item.id}>
        <Link
          href={item.href}
          onClick={closeMobileMenu}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200',
            'hover:bg-indigo-500/10 hover:text-indigo-400',
            'focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900',
            isActive 
              ? 'bg-indigo-500/20 text-indigo-400 border-l-4 border-indigo-500' 
              : 'text-gray-300'
          )}
          aria-current={isActive ? 'page' : undefined}
        >
          <Icon className={cn('h-5 w-5 flex-shrink-0', collapsed && 'mx-auto')} />
          {!collapsed && (
            <span className="font-medium truncate">{item.label}</span>
          )}
          {item.badge && !collapsed && (
            <span className="ml-auto rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-gray-900">
              {item.badge}
            </span>
          )}
        </Link>
      </li>
    );
  };

  const sidebarContent = (
    <>
      <div className="flex h-16 items-center justify-between px-4">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div className="relative">
              <SparklesIcon className="h-8 w-8 text-amber-400" />
              <div className="absolute -inset-1 bg-amber-400/20 blur-sm rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg bg-gradient-to-r from-amber-400 to-emerald-400 bg-clip-text text-transparent">
                SkillCraft
              </span>
              <span className="text-xs text-gray-400">Academy</span>
            </div>
          </Link>
        )}
        {collapsed && (
          <div className="mx-auto">
            <SparklesIcon className="h-8 w-8 text-amber-400" />
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className={cn(
            'hidden md:flex items-center justify-center h-8 w-8 rounded-lg',
            'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white',
            'transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500'
          )}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRightIcon className="h-4 w-4" /> : <ChevronLeftIcon className="h-4 w-4" />}
        </button>
        <button
          onClick={closeMobileMenu}
          className="md:hidden ml-auto rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white"
          aria-label="Close sidebar"
        >
          <XIcon className="h-6 w-6" />
        </button>
      </div>

      <div className="px-4 py-6 border-b border-gray-800">
        {!collapsed ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600" />
                  <div className="absolute -bottom-1 -right-1 rounded-full bg-amber-500 p-1">
                    <TrendingUpIcon className="h-4 w-4 text-gray-900" />
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-white">Alex Morgan</p>
                  <p className="text-sm text-gray-400">Level {userLevel}</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">XP Progress</span>
                <span className="font-bold text-amber-400">{userXp} XP</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (userXp % 1000) / 10)}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600" />
              <div className="absolute -bottom-1 -right-1 rounded-full bg-amber-500 p-0.5">
                <TrendingUpIcon className="h-3 w-3 text-gray-900" />
              </div>
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-1.5">{navigationItems.map(renderNavItem)}</ul>
      </nav>

      {!collapsed && (
        <div className="border-t border-gray-800 p-4">
          <div className="rounded-lg bg-gradient-to-r from-gray-800 to-gray-900 p-4">
            <div className="flex items-center gap-3">
              <BookOpenIcon className="h-5 w-5 text-emerald-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">Daily Quest</p>
                <p className="text-xs text-gray-400">Complete 3 minigames</p>
              </div>
              <div className="rounded-full bg-emerald-500/20 px-2 py-1">
                <span className="text-xs font-bold text-emerald-400">+150 XP</span>
              </div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-800">
              <div className="h-full w-2/3 rounded-full bg-emerald-500" />
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 md:hidden rounded-lg bg-gray-900 p-2 text-gray-400 hover:bg-gray-800 hover:text-white"
        aria-label="Open sidebar"
      >
        <MenuIcon className="h-6 w-6" />
      </button>

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-800 bg-gray-900 transition-all duration-300',
          'md:relative md:translate-x-0',
          collapsed && 'md:w-20',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Main navigation"
      >
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobileMenu}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
});

export default Sidebar;