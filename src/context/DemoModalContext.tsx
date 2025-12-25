"use client";

import React, { createContext, useContext, useState } from 'react';
import { Modal } from '../components/ui/Modal';
import { TallyForm } from '../components/features/TallyForm';

interface DemoModalContextType {
  openDemoModal: () => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextType | undefined>(undefined);

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openDemoModal = () => setIsOpen(true);
  const closeDemoModal = () => setIsOpen(false);

  return (
    <DemoModalContext.Provider value={{ openDemoModal, closeDemoModal }}>
      {children}
      <Modal 
        isOpen={isOpen} 
        onClose={closeDemoModal} 
        title="Schedule a Demo"
      >
        <TallyForm />
      </Modal>
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  const context = useContext(DemoModalContext);
  if (context === undefined) {
    throw new Error('useDemoModal must be used within a DemoModalProvider');
  }
  return context;
}
