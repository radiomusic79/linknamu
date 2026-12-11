"use client";

import { useCallback, useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 응답 순서가 뒤바뀌어도 횟수가 줄어들지 않도록 큰 값을 유지
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    throw new Error(`${url} 요청 실패 (${res.status})`);
  }
  return res.json();
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    fetchJson<Counts>("/api/clicks")
      .then((data) => setCounts((prev) => mergeCounts(prev, data)))
      .catch(console.error);
  }, []);

  const handleVisit = useCallback((id: string) => {
    // keepalive: 새 탭으로 전환되거나 페이지를 떠나도 요청이 끝까지 전송됨
    fetchJson<{ count: number }>(`/api/clicks/${id}`, {
      method: "POST",
      keepalive: true,
    })
      .then(({ count }) => setCounts((prev) => mergeCounts(prev, { [id]: count })))
      .catch(console.error);
  }, []);

  return (
    <ul className="mt-10 flex w-full flex-col gap-3.5 sm:mt-12 sm:gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onVisit={handleVisit}
          />
        </li>
      ))}
    </ul>
  );
}
