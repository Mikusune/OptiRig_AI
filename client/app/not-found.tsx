/* eslint-disable @next/next/no-img-element */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'OptiRig AI - 404 Not Found',
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-xl text-slate-400 mb-8">Halaman tidak ditemukan</p>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          Kembali ke Home
        </a>
      </div>
    </div>
  );
}
