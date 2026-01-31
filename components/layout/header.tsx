'use client';

import React, { memo, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Bars3Icon, 
  XMarkIcon, 
  UserCircleIcon, 
  BellIcon,
  SparklesIcon,
  ChevronDownIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';
import { 
  HomeIcon,
  MapIcon,
  PuzzlePieceIcon,
  ComputerDesktopIcon,
  UserGroupIcon,
  BriefcaseIcon
} from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { useAuthStore } from '@/stores/auth-store';

interface HeaderProps {
  userXP?: number;
  userLevel?: number;
  notificationCount?: number;
  currentWorld?: string;
}

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  requiresAuth?: boolean;
}

const Header: React.FC<HeaderProps> = memo(({
  userXP = 0,
  userLevel = 1,
  notificationCount = 0,
  currentWorld = 'Introduction'
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const navigationItems: NavigationItem[] = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon, description: 'Your learning hub', requiresAuth: true },
    { name: 'World Map', href: '/world-map', icon: MapIcon, description: 'Explore skill worlds', requiresAuth: true },
    { name: 'Minigames', href: '/minigames', icon: PuzzlePieceIcon, description: '50+ skill games', requiresAuth: true },
    { name: 'Simulators', href: '/simulators', icon: ComputerDesktopIcon, description: 'Real-world scenarios', requiresAuth: true },
    { name: 'Community', href: '/community', icon: UserGroupIcon, description: 'Learn together', requiresAuth: true },
    { name: 'Portfolio', href: '/portfolio', icon: BriefcaseIcon, description: 'Verified skills', requiresAuth: true },
  ];

  const publicNavigationItems = navigationItems.filter(item => !item.requiresAuth);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
    setIsNotificationsOpen(false);
  }, [pathname]);

  const handleLogout = useCallback(async () => {
    await logout();
    router.push('/');
  }, [logout, router]);

  const xpToNextLevel = 1000;
  const xpPercentage = Math.min((userXP / xpToNextLevel) * 100, 100);

  const currentNavItems = isAuthenticated ? navigationItems : publicNavigationItems;

  return (
    <header 
      className={clsx(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg' 
          : 'bg-gradient-to-b from-slate-900 to-slate-900/90'
      )}
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link 
              href="/" 
              className="flex items-center space-x-3 group"
              aria-label="SkillCraft Academy Home"
            >
              <div className="relative h-10 w-10">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl rotate-12 group-hover:rotate-0 transition-transform duration-300" />
                <AcademicCapIcon className="relative h-10 w-10 text-white p-2" aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  SkillCraft Academy
                </h1>
                <p className="text-xs text-slate-400 font-medium">Domina habilidades, juega tu progreso.</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Desktop navigation">
            {currentNavItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={clsx(
                    'group relative px-4 py-2 rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-400'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <div className="flex items-center space-x-2">
                    <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </Link>
              );
            })}
          </nav>

          {/* User Controls */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {/* XP Progress */}
                <div className="hidden md:block">
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-300">World: {currentWorld}</p>
                      <div className="flex items-center space-x-2">
                        <SparklesIcon className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                        <span className="text-xs font-bold text-cyan-400">Lvl {userLevel}</span>
                      </div>
                    </div>
                    <div className="w-32">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>{userXP} XP</span>
                        <span>{xpToNextLevel} XP</span>
                      </div>
                      <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${xpPercentage}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                          aria-valuenow={xpPercentage}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          role="progressbar"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                    className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    aria-label={`${notificationCount} notifications`}
                    aria-expanded={isNotificationsOpen}
                  >
                    <BellIcon className="h-6 w-6" aria-hidden="true" />
                    {notificationCount > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                        {notificationCount > 9 ? '9+' : notificationCount}
                      </span>
                    )}
                  </button>
                  <AnimatePresence>
                    {isNotificationsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-80 rounded-xl bg-slate-800 border border-slate-700 shadow-xl py-2"
                        role="menu"
                        aria-label="Notifications menu"
                      >
                        <div className="px-4 py-2 border-b border-slate-700">
                          <h3 className="font-bold text-white">Notifications</h3>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                          <div className="px-4 py-3 hover:bg-slate-700/50">
                            <p className="text-sm text-slate-300">New quest available in Communication World</p>
                            <span className="text-xs text-cyan-400">2 minutes ago</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-800 transition-colors"
                    aria-label="User menu"
                    aria-expanded={isUserMenuOpen}
                  >
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                      {user?.avatar ? (
                        <Image
                          src={user.avatar}
                          alt={user.name || 'User avatar'}
                          width={36}
                          height={36}
                          className="rounded-full"
                        />
                      ) : (
                        <UserCircleIcon className="h-8 w-8 text-white" aria-hidden="true" />
                      )}
                    </div>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-white truncate max-w-[120px]">
                        {user?.name || 'Adventurer'}
                      </p>
                      <p className="text-xs text-slate-400">Skill Explorer</p>
                    </div>
                    <ChevronDownIcon
                      className={clsx(
                        'h-5 w-5 text-slate-400 transition-transform',
                        isUserMenuOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-48 rounded-xl bg-slate-800 border border-slate-700 shadow-xl py-1"
                        role="menu"
                        aria-label="User menu options"
                      >
                        <Link
                          href="/profile"
                          className="flex items-center space-x-2 px-4 py-3 hover:bg-slate-700/50 text-slate-300 hover:text-white"
                          role="menuitem"
                        >
                          <UserCircleIcon className="h-5 w-5" aria-hidden="true" />
                          <span>Profile</span>
                        </Link>
                        <Link
                          href="/settings"
                          className="flex items-center space-x-2 px-4 py-3 hover:bg-slate-700/50 text-slate-300 hover:text-white"
                          role="menuitem"
                        >
                          <SparklesIcon className="h-5 w-5" aria-hidden="true" />
                          <span>Settings</span>
                        </Link>
                        <div className="border-t border-slate-700 my-1" />
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-2 px-4 py-3 hover:bg-slate-700/50 text-red-400 hover:text-red-300 text-left"
                          role="menuitem"
                        >
                          <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                          <span>Logout</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Start Journey
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur-md overflow-hidden"
            role="menu"
            aria-label="Mobile navigation menu"
          >
            <div className="px-4 py-6 space-y-4">
              {currentNavItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={clsx(
                      'flex items-center space-x-3 rounded-lg px-4 py-3 transition-colors',
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                        : 'text-slate-200 hover:text-white hover:bg-slate-800'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                    role="menuitem"
                  >
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                    <div className="flex-1 text-left">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.description}</p>
                    </div>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}

              {isAuthenticated ? (
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <Link
                    href="/profile"
                    className="flex items-center space-x-3 rounded-lg px-4 py-3 text-slate-200 hover:text-white hover:bg-slate-800"
                    role="menuitem"
                  >
                    <UserCircleIcon className="h-6 w-6" aria-hidden="true" />
                    <div className="text-left">
                      <p className="font-semibold">{user?.name || 'Adventurer'}</p>
                      <p className="text-xs text-slate-400">View profile</p>
                    </div>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 rounded-lg px-4 py-3 text-red-400 hover:text-red-300 hover:bg-slate-800"
                    role="menuitem"
                  >
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                    <span className="font-semibold">Logout</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <Link
                    href="/login"
                    className="block w-full text-center px-4 py-3 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800 font-medium"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className="block w-full text-center px-4 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold hover:opacity-90"
                  >
                    Start Journey
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;