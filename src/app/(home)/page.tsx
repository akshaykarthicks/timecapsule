import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-fd-background">
      {/* Hero Section - Full Screen */}
      <section className="relative flex-1 flex items-center justify-center px-6">
        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-fd-foreground">
              Time Capsule
            </h1>
            <p className="text-2xl md:text-3xl text-fd-primary">
              Seal memories for tomorrow.
            </p>
            <p className="text-lg text-fd-muted-foreground leading-relaxed">
              A digital vault for your most precious memories. Write letters to your future self, 
              capture moments for loved ones, and schedule their delivery for years to come. 
              Your future is a message away.
            </p>
            <div className="flex gap-4 pt-4">
              <Link 
                href="/docs" 
                className="px-8 py-3 bg-fd-primary text-fd-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                View Documentation
              </Link>
              <a 
                href="https://time-capsule-xjtz.onrender.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border-2 border-fd-primary text-fd-primary rounded-lg font-semibold hover:bg-fd-primary hover:text-fd-primary-foreground transition-colors"
              >
                Try Live Demo
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-fd-primary/30">
              <Image 
                src="/hero.jpg" 
                alt="Time Capsule Hero" 
                width={600} 
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
