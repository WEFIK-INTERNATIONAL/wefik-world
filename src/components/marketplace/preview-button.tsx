'use client';

import React, { useState } from 'react';
import { MonitorPlay } from 'lucide-react';
import { LiveDemoViewer } from '@/components/marketplace/live-demo-viewer';

interface PreviewButtonProps {
  product: { title: string; demo_url?: string; category?: { name: string } | null };
  className: string;
}

export function PreviewButton({ product, className }: PreviewButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={`${className} cursor-pointer`}>
        <MonitorPlay className="w-4 h-4" aria-hidden="true" />
        Live preview
      </button>
      <LiveDemoViewer product={product} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
