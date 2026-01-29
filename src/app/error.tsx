"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">오류가 발생했습니다</h1>
      <p className="text-muted-foreground">
        예기치 않은 오류가 발생했습니다. 다시 시도해 주세요.
      </p>
      <Button onClick={reset} className="mt-4">
        다시 시도
      </Button>
    </div>
  );
}
