'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, BookOpen, MessageCircle, User, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: Home, label: 'Home', href: '/dashboard' },
  { icon: BookOpen, label: 'Syllabus', href: '/syllabus' },
  { icon: Award, label: 'Progress', href: '/progress' },
  { icon: MessageCircle, label: 'Doubts', href: '/doubts' },
  { icon: User, label: 'Profile', href: '/profile' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="bottom-nav md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <motion.button
              key={item.href}
              whileTap={{ scale: 0.9 }}
              onClick={() => router.push(item.href)}
              className={cn(
                'flex flex-col items-center justify-center px-4 py-2 rounded-xl transition-all',
                isActive
                  ? 'text-light-accent dark:text-dark-accent'
                  : 'text-light-text-secondary dark:text-dark-text-secondary'
              )}
            >
              <div className="relative">
                <Icon className="w-6 h-6" />
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-light dark:bg-gradient-dark rounded-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </div>
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
