"use client";

import { useEffect, useState } from "react";

/**
 * 컴포넌트가 마운트되었는지 확인하는 훅
 * hydration 이슈를 방지하기 위해 사용
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
