/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { GamesView } from './components/GamesView';
import { WalletView } from './components/WalletView';
import { InfoView } from './components/InfoView';
import { AdminView } from './components/AdminView';
import { ProfileView } from './components/ProfileView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [language, setLanguage] = useState('EN');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard key="dashboard" />;
      case 'games':
        return <GamesView key="games" />;
      case 'wallet':
        return <WalletView key="wallet" />;
      case 'info':
        return <InfoView key="info" />;
      case 'admin':
        return <AdminView key="admin" />;
      case 'profile':
        return <ProfileView key="profile" />;
      default:
        return <Dashboard key="dashboard" />;
    }
  };

  return (
    <Layout 
      activeSection={activeSection} 
      setActiveSection={setActiveSection}
      language={language}
      setLanguage={setLanguage}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

