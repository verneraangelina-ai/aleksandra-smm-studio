import { About } from "@/components/site/about";
import { Brief } from "@/components/site/brief";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Portfolio } from "@/components/site/portfolio";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { WhyMe } from "@/components/site/why-me";

function App() {
  return (
    <div className="relative min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyMe />
        <About />
        <Process />
        <Portfolio />
        <Brief />
      </main>
      <Footer />
    </div>
  );
}

export default App;
