import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white border-r">
        <nav className="p-4">
          <h2 className="text-xl font-bold mb-4">Painel Admin</h2>
          <ul>
            <li className="mb-2"><a href="/painel" className="text-blue-600 hover:underline">Dashboard</a></li>
            <li className="mb-2"><a href="/" className="text-blue-600 hover:underline">Ver Site</a></li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        {/* Auth Guard should be implemented here */}
        {children}
      </main>
    </div>
  );
}
