import Navbar from "./components/Navbar";

function App() {
  return (
    <main className="min-h-screen bg-background text-text-main">
      <div className="mx-auto max-w-6xl px-6">
        <header className="flex justify-center pt-6">
          <Navbar />
        </header>
      </div>
    </main>
  );
}

export default App;
