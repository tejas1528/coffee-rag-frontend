'use client';

import { useEffect, useState } from 'react';
import { checkHealth } from '@/lib/api';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function StatusBanner() {
  const [status, setStatus] = useState<{ healthy: boolean; message: string } | null>(null);

  useEffect(() => {
    const checkApi = async () => {
      const result = await checkHealth();
      setStatus({ healthy: result.status, message: result.message });
    };
    
    checkApi();
    const interval = setInterval(checkApi, 30000); // Check every 30s
    
    return () => clearInterval(interval);
  }, []);

  if (!status) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 py-2 px-4 text-center text-sm ${
        status.healthy
          ? 'bg-green-500 text-white'
          : 'bg-red-500 text-white'
      }`}
    >
      <div className="flex items-center justify-center gap-2">
        {status.healthy ? (
          <CheckCircle2 className="w-4 h-4" />
        ) : (
          <AlertCircle className="w-4 h-4" />
        )}
        <span>{status.message}</span>
      </div>
    </div>
  );
}