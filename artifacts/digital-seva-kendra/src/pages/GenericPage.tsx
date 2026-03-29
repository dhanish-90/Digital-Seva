import { TopBar } from "@/components/ui/TopBar";
import { NavBar } from "@/components/ui/NavBar";
import { Footer } from "@/components/ui/Footer";

// A generic page template for About, Services, Contact etc.
export default function GenericPage({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <TopBar />
      <NavBar />
      
      {/* Page Header */}
      <div className="bg-primary text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{title}</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">{subtitle}</p>
        </div>
      </div>

      <main className="flex-grow py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="w-20 h-20 bg-muted rounded-full mx-auto mb-6 flex items-center justify-center">
               <svg className="w-10 h-10 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-4">Content Coming Soon</h2>
            <p className="text-muted-foreground">
              This page is part of the UI template. In a full implementation, this would contain the specific content for {title}.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
