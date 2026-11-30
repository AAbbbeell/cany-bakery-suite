import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { formatNaira } from "@/lib/catalog";
import { useAuth } from "@/store/auth";
import { useProtectedRoute } from "@/hooks/use-protected-route";
import { signOut } from "@/lib/supabase";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Your Account — CANY" },
      { name: "description", content: "Manage your CANY orders, wishlist, addresses and account details." },
      { property: "og:title", content: "Your Account — CANY" },
      { property: "og:description", content: "Manage orders, wishlist, addresses and account details." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Account,
});

const tabs = ["Overview", "Orders", "Account details", "Addresses", "Security"] as const;

const orders = [
  { id: "CANY-10248", total: 450000, status: "Processing", date: "12 Aug 2026" },
  { id: "CANY-10192", total: 88000, status: "Delivered", date: "28 Jul 2026" },
  { id: "CANY-10155", total: 1250000, status: "Delivered", date: "04 Jul 2026" },
];

function Account() {
  const navigate = useNavigate();
  const { user, loading } = useProtectedRoute();
  const { setUser } = useAuth();
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (loading) {
    return (
      <div className="container-cany flex min-h-screen items-center justify-center py-12">
        <p className="text-muted-foreground">Loading your account...</p>
      </div>
    );
  }

  const userEmail = user?.email || "User";
  const userName = user?.user_metadata?.['full_name'] || userEmail.split("@")[0];

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await signOut();
      setUser(null);
      navigate({ to: "/" });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Welcome back, {userName}</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Account sections" className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`block w-full rounded-md px-3 py-2 text-left text-sm ${
                tab === t ? "bg-secondary font-semibold" : "text-muted-foreground hover:bg-secondary/60"
              }`}
            >
              {t}
            </button>
          ))}
          <Link to="/wishlist" className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary/60">
            Wishlist
          </Link>
          <button 
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="block w-full rounded-md px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10 disabled:opacity-50"
          >
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </nav>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          {tab === "Overview" || tab === "Orders" ? (
            <>
              <h2 className="font-display text-xl font-semibold">Recent Orders</h2>
              <ul className="mt-5 divide-y divide-border">
                {orders.map((o) => (
                  <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
                    <div>
                      <p className="font-semibold">Order #{o.id}</p>
                      <p className="text-xs text-muted-foreground">{o.date}</p>
                    </div>
                    <span>{formatNaira(o.total)}</span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{o.status}</span>
                    <Link to="/track-order" className="text-xs font-semibold text-accent">
                      Track
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : tab === "Account details" ? (
            <dl className="space-y-3 text-sm">
              <Row label="Name" value={user?.user_metadata?.['full_name'] || "Not set"} />
              <Row label="Email" value={user?.email || "Not set"} />
              <Row label="Account created" value={new Date(user?.created_at || "").toLocaleDateString()} />
            </dl>
          ) : tab === "Addresses" ? (
            <p className="text-sm text-muted-foreground">12 Bakers Way, Ikeja, Lagos, Nigeria.</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Password and security settings become available soon.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border pb-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
