import { DashboardSidebar } from './sidebar'
import { DashboardTopbar } from './topbar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <DashboardSidebar />
      <DashboardTopbar />
      <main className="ml-64 pt-16">
        <div className="p-6 max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  )
}
