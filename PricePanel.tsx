
'use client';
import { useEffect, useState } from 'react';
import { fetchUniAndBtc } from '@/lib/prices';

export default function PricePanel() {
  const [data, setData] = useState<{uniUsd?: number; uniCad?: number; btcSlopePct?: number}>({});
  const [ts, setTs] = useState<Date | null>(null);

  async function load() {
    try {
      const d = await fetchUniAndBtc();
      setData(d);
      setTs(new Date());
    } catch {}
  }
  useEffect(() => { load(); const id = setInterval(load, 60_000); return () => clearInterval(id); }, []);

  return (
    <div style={{ marginTop: 12, padding: 12, border: '1px solid #eee', borderRadius: 12 }}>
      <b>Market</b>
      <div>UNI ≈ CAD {data.uniCad?.toFixed(4) ?? '-'} • USD {data.uniUsd?.toFixed(4) ?? '-'}</div>
      <div>BTC 24h slope: {data.btcSlopePct?.toFixed(2) ?? '-'}%</div>
      <div style={{ color: '#666' }}>Updated: {ts ? ts.toLocaleTimeString() : '-'}</div>
    </div>
  );
}
