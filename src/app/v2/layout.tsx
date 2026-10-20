import Footer from "@/components/Footer";

export default function V2Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}
