import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());

  // Cursor tracking for responsive animation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll detection for animations
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-slate-50 text-slate-900 overflow-hidden">
      {/* Animated background elements - Light mode */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div
          className="absolute w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"
          style={{
            animation: "blob 7s infinite",
            top: "10%",
            left: "10%",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"
          style={{
            animation: "blob 7s infinite 2s",
            top: "50%",
            right: "10%",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"
          style={{
            animation: "blob 7s infinite 4s",
            bottom: "10%",
            left: "50%",
          }}
        />

        {/* Cursor-following light effect */}
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-300 via-teal-300 to-blue-300 rounded-full mix-blend-screen filter blur-3xl opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            transform: "translate(-50%, -50%)",
            opacity: 0.15,
            boxShadow: `0 0 80px rgba(20, 184, 166, 0.4), 0 0 120px rgba(59, 130, 246, 0.3)`,
          }}
        />
        
        {/* Secondary cursor glow */}
        <div
          className="absolute w-32 h-32 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full mix-blend-screen filter blur-2xl opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            transform: "translate(-50%, -50%)",
            opacity: 0.25,
            boxShadow: `0 0 40px rgba(20, 184, 166, 0.6)`,
          }}
        />
      </div>

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md shadow-lg border-b border-slate-200"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
            Elias for SIT
          </div>
          <div className="flex gap-6 items-center">
            <a
              href="#vision"
              className="text-slate-700 hover:text-teal-600 transition-colors font-medium"
            >
              Vision
            </a>
            <a
              href="#mission"
              className="text-slate-700 hover:text-teal-600 transition-colors font-medium"
            >
              Mission
            </a>
            <Button className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white border-0 shadow-lg hover:shadow-xl transition-all">
              Vote Elias
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl w-full relative z-10">
          {/* Left side - Text content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-slate-900">
                <span className="bg-gradient-to-r from-teal-600 via-blue-600 to-blue-700 bg-clip-text text-transparent">
                  Elias for SIT President
                </span>
              </h1>
              <p className="text-2xl text-teal-700 font-semibold">
                "Let's Write a History for SIT"
              </p>
            </div>

            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              As SIT's first-generation students, we hold the right to define our legacy. We can build a college that promotes excellence, innovation, and solidarity for generations to come.
            </p>

            <div className="flex gap-4 pt-4">
              <Button className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white border-0 text-lg px-8 py-6 rounded-lg transition-all hover:scale-105 hover:shadow-2xl shadow-lg">
                Vote For Elias
              </Button>
              <Button
                variant="outline"
                className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 text-lg px-8 py-6 rounded-lg transition-all hover:scale-105" style={{display: 'none'}}
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative flex justify-center items-center animate-fade-in-down">
            <div className="relative w-80 h-96 group">
              {/* Glowing border effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-blue-400 to-blue-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

              {/* Image container */}
              <div className="relative bg-gradient-to-br from-slate-100 to-blue-50 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/elias.png"
                  alt="Elias Mihret"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 rounded-full text-white font-bold shadow-lg animate-bounce">
                Vote Elias
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in" data-animate>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Our Mission
              </span>
            </h2>
            <p className="text-lg text-slate-600">
              Building the foundation for SIT's legacy
            </p>
          </div>

          <div className="relative bg-gradient-to-br from-white to-blue-50 backdrop-blur-sm border-2 border-slate-200 rounded-3xl p-12 shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in-up" data-animate>
            <div className="absolute top-8 left-8 text-6xl opacity-10">✨</div>

            <div className="relative z-10 space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                We are the <span className="font-bold text-teal-600">pioneers</span> of this institution. Every step we take, every success we achieve sets the benchmark of the legacy of SIT for generations to come. We have the freedom to build a culture of <span className="font-bold text-blue-600">curiosity, intellectual fearlessness, and deep collaboration</span>.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed">
                Together, we will not be trapped in the lines others made about what excellence should be. We will decide and draw our own future based on what we think it has to be. Let's challenge ourselves, challenge our professors, and open new possibilities.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed">
                <span className="font-bold text-teal-600">Every Ethiopian is counting on us</span> to make history. Let's make them proud and make their dreams come true.
              </p>

              <div className="pt-6 border-t-2 border-slate-200">
                <p className="text-xl font-bold text-transparent bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text">
                  Integrity First, Excellence Always. I am SIT.
                </p>
              </div>
            </div>

            <div className="absolute bottom-8 right-8 text-6xl opacity-10">🎯</div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in" data-animate>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Vision for SIT
              </span>
            </h2>
            <p className="text-lg text-slate-600">Why Vote for Elias?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision items */}
            {[
              {
                title: "Unity & Collaboration",
                description:
                  "Strengthen the bond between students, departments, and clubs.",
                icon: "🤝",
                delay: 0,
              },
              {
                title: "Student Empowerment",
                description:
                  "Encourage new ideas, leadership, and opportunities for all.",
                icon: "💡",
                delay: 100,
              },
              {
                title: "Campus Development",
                description:
                  "Work with administration to improve facilities and student life.",
                icon: "🏢",
                delay: 200,
              },
              {
                title: "Transparency & Voice",
                description:
                  "Ensure every student's voice matters and is heard.",
                icon: "📢",
                delay: 300,
              },
              {
                title: "Integrity & Excellence",
                description: "Help students unleash their ability with honesty.",
                icon: "⭐",
                delay: 400,
              },
              {
                title: "Innovation & Culture",
                description:
                  "Build a culture of curiosity, intellectual fearlessness, and collaboration.",
                icon: "🚀",
                delay: 500,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                id={`vision-${idx}`}
                data-animate
                className={`group relative bg-white border-2 border-slate-200 rounded-2xl p-8 hover:border-teal-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                  visibleItems.has(`vision-${idx}`) ? "animate-fade-in-up" : ""
                }`}
                style={{
                  animationDelay: `${idx * 100}ms`,
                  opacity: visibleItems.has(`vision-${idx}`) ? 1 : 0,
                }}
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 group-hover:rotate-12">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-teal-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 group-hover:text-slate-800 transition-colors leading-relaxed">
                  {item.description}
                </p>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/0 to-blue-500/0 group-hover:from-teal-500/5 group-hover:to-blue-500/5 rounded-2xl transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in" data-animate>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-slate-900">
            <span className="bg-gradient-to-r from-teal-600 via-blue-600 to-blue-700 bg-clip-text text-transparent">
              Vote Elias for President
            </span>
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Be part of the first history we'll write at SIT.
          </p>
          <Button className="bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white border-0 text-xl px-12 py-8 rounded-lg transition-all hover:scale-110 hover:shadow-2xl shadow-lg">
            Vote For Elias
          </Button>

          {/* Contact info */}
          <div className="mt-12 flex justify-center gap-6 text-slate-600">
            <a
              href="https://t.me/Ten_Duotrigintillion_googol"
              className="hover:text-teal-600 transition-colors flex items-center gap-2 font-medium"
            >
              <span>📱</span> @Ten_Duotrigintillion_googol
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t-2 border-slate-200 py-8 px-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center text-slate-600">
          <p className="font-medium">
            Elias for SIT President • "Let's Write a History for SIT" • 2025
          </p>
        </div>
      </footer>

      {/* Global animations */}
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}

