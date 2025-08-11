
'use client';
import React, { useState } from 'react';
import { subscribePush } from '@/lib/push';
import PricePanel from '@/app/components/PricePanel';

const PUB = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '';
const PUBKEY = PUB as string;

export default function Page() {
  const [status, setStatus] = useState('');

  async function enablePush() {
    try {
      await subscribePush(PUBKEY);
      setStatus('Push notifications enabled ✅');
    } catch (e:any) {
      setStatus('Enable failed: ' + (e?.message || String(e)));
    }
  }
  async function sendTest() {
    const res = await fetch('/api/broadcast', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-broadcast-key': (process.env.NEXT_PUBLIC_BROADCAST_KEY || '') },
      body: JSON.stringify({ title: 'Test Trade Alert', body: 'Hello from UNI DCA PWA' })
    });
    setStatus(res.ok ? 'Test sent (if subscribed)' : 'Broadcast failed');
  }

  return (
    <div style={{ maxWidth: 840, margin: '16px auto', padding: 16 }}>
      <h1>UNI DCA Trader</h1>
      <div style={{ display:'flex', gap: 12, marginTop: 12 }}>
        <button onClick={enablePush}>Enable Push</button>
        <button onClick={sendTest}>Send Test</button>
      </div>
      <p style={{ marginTop: 8, color: '#555' }}>{status}</p>
      <PricePanel />
      <hr style={{ margin: '20px 0' }}/>
      <p>Install via Safari → Share → Add to Home Screen. Keep Safari running in background for push reliability on iPhone.</p>
    </div>
  );
}
