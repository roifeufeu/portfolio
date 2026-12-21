import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";

function App() {
  return (
    <main className="min-h-screen bg-background text-text-main">
      <div className="mx-auto max-w-6xl px-6">
        <header className="hidden justify-center pt-6 md:flex">
          <Navbar />
        </header>

        <Hero />
      </div>
    </main>
  );
}

export default App;
