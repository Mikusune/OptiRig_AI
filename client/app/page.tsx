'use client';

import React, { useState } from 'react';
import { ChatInterface } from '@/components/ChatInterface';
import { Sidebar } from '@/components/Sidebar';

export default function Home() {
  const [systemInfo, setSystemInfo] = useState({
    cpu: '',
    gpu: '',
    ram: '',
    motherboard: '',
    powerSupply: '',
  });

  return (
    <main className="h-screen flex overflow-hidden bg-slate-900">
      {/* Sidebar */}
      <div className="hidden lg:flex w-72 flex-col">
        <Sidebar
          systemInfo={systemInfo}
          onSystemInfoChange={setSystemInfo}
        />
      </div>

      {/* Chat Interface */}
      <div className="flex-1 flex flex-col min-w-0">
        <ChatInterface systemInfo={systemInfo} />
      </div>
    </main>
  );
}
