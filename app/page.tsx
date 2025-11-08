import Hero from "./components/Hero";
import Features from "./components/Features";
import CTAForm from "./components/CTAForm";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero 섹션 */}
      <Hero />

      {/* Features/Value 섹션 */}
      <Features />

      {/* CTA 폼 섹션 */}
      <CTAForm />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            © 2024 AI 창업 코파일럿. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
