"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import type { LinkItem } from "@/lib/site";

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [clicks, setClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : {}))
      // 응답을 기다리는 사이에 누른 클릭이 옛 값으로 덮이지 않게 합친다.
      .then((saved: Record<string, number>) => setClicks((prev) => ({ ...saved, ...prev })))
      .catch(() => {});
  }, []);

  const record = async (id: string) => {
    try {
      const res = await fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
        keepalive: true,
      });
      if (!res.ok) return;
      const { count } = await res.json();
      setClicks((prev) => ({ ...prev, [id]: count }));
    } catch {
      // 집계에 실패해도 링크 이동은 막지 않는다.
    }
  };

  return (
    <ul className="links">
      {links.map((link) => (
        <li key={link.id}>
          <a
            className="card"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => record(link.id)}
            onAuxClick={(e) => e.button === 1 && record(link.id)}
          >
            <span className="card-icon">
              <Icon name={link.icon} />
            </span>
            <span className="card-title">{link.title}</span>
            <span className="card-count">클릭 {clicks[link.id] ?? 0}</span>
            <Icon name="arrow" className="card-arrow" />
          </a>
        </li>
      ))}
    </ul>
  );
}
