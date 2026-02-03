import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { GlobalBeans } from "./GlobalBeans";

interface LayoutProps {
  children: React.ReactNode;
  showGlobalBeans?: boolean;
  beanCount?: number;
}

export function Layout({ children, showGlobalBeans = true, beanCount }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      {showGlobalBeans && <GlobalBeans count={beanCount} />}
      <Navbar />
      <main className="relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
