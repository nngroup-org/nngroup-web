"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Loader2, Lock } from "lucide-react";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F4EE] px-4 py-12 text-[#141413]">
      <div className="w-full max-w-md overflow-hidden rounded-[28px] border border-[#E6DFD3] bg-white shadow-2xl shadow-black/10">
        {/* Clean Centered Logo Obsidian Header */}
        <div className="flex flex-col items-center bg-[#141413] px-7 py-8 text-center text-white">
          <div className="relative h-20 w-20 overflow-hidden rounded-full">
            <Image
              src="/images/logo.png"
              alt="NN Group"
              fill
              priority
              sizes="80px"
              className="object-contain brightness-115 contrast-110 drop-shadow-[0_0_16px_rgba(229,193,112,0.4)]"
            />
          </div>
          <h1 className="mt-4 text-xl font-extrabold tracking-tight">
            Admin Sign In
          </h1>
          <p className="mt-1 text-xs text-white/60">
            Enter your credentials to manage NN Group.
          </p>
        </div>

        {/* Minimal Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-7">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#3D3A35]">
              Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] outline-none transition focus:border-[#141413] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#3D3A35]">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F4] px-4 py-3 text-sm text-[#141413] outline-none transition focus:border-[#141413] focus:bg-white"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-obsidian flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Signing In...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4 text-[#F0D28C]" /> Sign In
              </>
            )}
          </button>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B655D] hover:text-[#141413]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Return to Website
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
