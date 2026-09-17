"use client";

import { useEffect, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from "@/store/query-client";
import { initMocks, isMockingEnabled } from "@/lib/msw-init";

export function Providers({ children }: { children: React.ReactNode }) {
  const [mocksReady, setMocksReady] = useState(!isMockingEnabled);

  useEffect(() => {
    if (!isMockingEnabled) {
      return;
    }
    void initMocks().then(() => setMocksReady(true));
  }, []);

  if (!mocksReady) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
