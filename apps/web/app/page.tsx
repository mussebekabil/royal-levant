import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col flex-1 items-center">
        <Hero />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
