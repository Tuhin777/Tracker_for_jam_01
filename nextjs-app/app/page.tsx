'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard after 2 seconds
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-light-bg via-light-primary/20 to-light-secondary/20 dark:from-dark-bg dark:via-dark-primary/20 dark:to-dark-secondary/20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-6xl md:text-8xl font-bold bg-gradient-light dark:bg-gradient-dark bg-clip-text text-transparent mb-4"
        >
          IIT JAM
        </motion.h1>
        <motion.p
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          className="text-2xl md:text-3xl text-light-text dark:text-dark-text font-semibold"
        >
          Chemistry 2026
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-light-text-secondary dark:text-dark-text-secondary mt-4"
        >
          Loading your study tracker...
        </motion.p>
      </motion.div>
    </div>
  );
}
