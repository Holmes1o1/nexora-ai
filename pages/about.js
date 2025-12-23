// pages/about.js
import Navbar from '../components/Navbar';

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold">About NEXORA</h1>
        <p className="text-gray-400 mt-2">NEXORA is a demo trading dashboard showcasing AI-generated signals and live charts. This is a placeholder About page.</p>
      </main>
    </div>
  );
}
