"use client";

import { useState } from "react";

export default function TestBandwidthPage() {
  const [downloadCount, setDownloadCount] = useState(0);

  // Generates a ~10 MB chunk of binary data on the fly
  const handleDownload = () => {
    const megabyteSize = 10; // Change this if you want an even bigger file (e.g., 50 for 50MB)
    const bufferSize = megabyteSize * 1024 * 1024;
    const dummyData = new Uint8Array(bufferSize);
    
    // Fill with pseudo-data so it compresses less and consumes real network egress
    for (let i = 0; i < dummyData.length; i += 1024) {
      dummyData[i] = Math.floor(Math.random() * 256);
    }

    const blob = new Blob([dummyData], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = `klade-bandwidth-test-${megabyteSize}mb.bin`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadCount((prev) => prev + 1);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 font-mono bg-zinc-950 text-white">
      <div className="max-w-md w-full p-8 rounded-3xl border border-zinc-800 bg-zinc-900/50 space-y-6 text-center">
        <h1 className="text-xl font-bold tracking-tight">Klade Bandwidth Stress Test</h1>
        <p className="text-sm text-zinc-400">
          Click the button below to download a 10MB test payload. Repeat a few times to spike your project egress and test tier enforcement limits.
        </p>

        <button
          onClick={handleDownload}
          className="w-full py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 font-bold transition-colors text-sm shadow-lg shadow-purple-900/20"
        >
          Download 10MB Payload
        </button>

        <div className="text-xs text-zinc-500 pt-2 border-t border-zinc-800/80">
          Downloads triggered this session: <span className="text-purple-400 font-bold">{downloadCount}</span> 
          ({downloadCount * 10} MB total requested)
        </div>
      </div>
      <p>I'm the greatest to ever do it</p>
    </main>
  );
}
