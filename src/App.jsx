import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";

function App() {
  return (
    <main className="min-h-screen bg-background text-text-main">
      <div className="mx-auto max-w-6xl px-6 pb-6">
        <header className="flex justify-center pt-6">
          <Navbar />
        </header>

        <Hero />
        <Projects />
      </div>
    </main>
  );
}

export default App;
