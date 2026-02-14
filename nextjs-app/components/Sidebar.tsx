'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, BookOpen, MessageCircle, User, Award, Settings, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';
import { signOut } from '@/lib/supabase';

const navItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: BookOpen, label: 'Syllabus', href: '/syllabus' },
  { icon: Award, label: 'Progress', href: '/progress' },
  { icon: MessageCircle, label: 'Doubts', href: '/doubts' },
  { icon: User, label: 'Profile', href: '/profile' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <aside className="sidebar hidden md:flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-light-border/50 dark:border-dark-border/50">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold bg-gradient-light dark:bg-gradient-dark bg-clip-text text-transparent"
        >
          IIT JAM Chemistry
        </motion.h1>
        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
          2026 Prep Tracker
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <motion.button
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push(item.href)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all',
                isActive
                  ? 'bg-gradient-light dark:bg-gradient-dark text-white shadow-lg'
                  : 'text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-primary/10 dark:hover:bg-dark-primary/10'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-light-border/50 dark:border-dark-border/50 space-y-2">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
            Theme
          </span>
          <ThemeToggle />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </motion.button>
      </div>
    </aside>
  );
}
