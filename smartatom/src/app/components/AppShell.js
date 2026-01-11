"use client";

import { useRouter } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { clearSession, getSession } from "../lib/auth";
import { useEffect, useState } from "react";

export default function AppShell({ title, navItems, children, guardRole }) {
  const router = useRouter();
  const [session, setSession] = useState(null);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace("/login");
      return;
    }
    if (guardRole && s.role !== guardRole) {
      router.replace(s.role === "SUPER_ADMIN" ? "/superadmin" : "/dashboard");
      return;
    }
    setSession(s);
  }, [router, guardRole]);

  function logout() {
    clearSession();
    router.replace("/login");
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center text-zinc-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar
        items={navItems}
        brandHref={session.role === "SUPER_ADMIN" ? "/superadmin" : "/dashboard"}
        brandSubtitle={session.role === "SUPER_ADMIN" ? "Super Admin Console" : "User Console"}
      />

      <div className="flex-1 flex flex-col">
        <Topbar title={title} userName={session.name} onLogout={logout} />

        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
