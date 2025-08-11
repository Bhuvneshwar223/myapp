import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">TechNova IT</h1>
          <nav className="space-x-6 text-gray-700 font-medium">
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 leading-tight">
          Empowering Your Business with Modern IT Solutions
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          We provide top-notch software development, cloud solutions, and IT consulting
          to help you stay ahead in the digital era.
        </p>
        <div className="mt-6 space-x-4">
          <a
            href="#contact"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Get Started
          </a>
          <a
            href="#services"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-10 py-4">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} TechNova IT. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
