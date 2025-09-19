'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setIsVisible(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transform: `scale(${isVisible ? 1 : 0.5})`,
          }}
        />
        <div 
          className="absolute w-64 h-64 bg-blue-500/20 rounded-full blur-2xl transition-all duration-1000 ease-out delay-200"
          style={{
            right: mousePosition.x - 128,
            bottom: mousePosition.y - 128,
            transform: `scale(${isVisible ? 0.8 : 0.3})`,
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            SHAYAN
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
            <a href="#games" className="hover:text-purple-400 transition-colors">Games</a>
            <a href="#team" className="hover:text-purple-400 transition-colors">Team</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
          </div>
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30 px-4 py-2 text-sm">
              🎮 Next-Gen Gaming Studio
            </Badge>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
                SHAYAN
              </span>
              <br />
              <span className="text-4xl md:text-6xl text-gray-300">
                Gaming Studio
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Crafting immersive gaming experiences that push the boundaries of creativity and technology. 
              Join us on an epic journey through digital worlds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                Explore Games
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-purple-500 text-purple-300 hover:bg-purple-500/10 text-lg px-8 py-6 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                Watch Trailer
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Game Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-4 h-4 bg-purple-400 rounded-full animate-bounce delay-1000" />
          <div className="absolute top-40 right-20 w-6 h-6 bg-pink-400 rounded-full animate-bounce delay-2000" />
          <div className="absolute bottom-40 left-20 w-3 h-3 bg-blue-400 rounded-full animate-bounce delay-3000" />
          <div className="absolute bottom-20 right-10 w-5 h-5 bg-purple-400 rounded-full animate-bounce delay-1000" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-purple-400">Shayan</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We are passionate game developers creating unforgettable experiences that combine 
              cutting-edge technology with artistic vision.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">🎮</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-400">Innovation</h3>
                <p className="text-gray-400">
                  Pushing the boundaries of what's possible in gaming with cutting-edge technology.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-400">Creativity</h3>
                <p className="text-gray-400">
                  Crafting unique worlds and stories that captivate players worldwide.
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-purple-500/30 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-400">Performance</h3>
                <p className="text-gray-400">
                  Optimized experiences that run smoothly on all platforms and devices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="relative z-10 py-20 px-6 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-purple-400">Games</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover our portfolio of immersive gaming experiences.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Cyber Nexus",
                description: "A futuristic RPG set in a cyberpunk world",
                image: "🎯",
                status: "In Development"
              },
              {
                title: "Mystic Realms",
                description: "Fantasy adventure with magical creatures",
                image: "🏰",
                status: "Coming Soon"
              },
              {
                title: "Space Odyssey",
                description: "Epic space exploration and combat",
                image: "🚀",
                status: "Released"
              }
            ].map((game, index) => (
              <Card key={index} className="bg-slate-800/50 border-purple-500/30 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                    {game.image}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-center">{game.title}</h3>
                  <p className="text-gray-400 text-center mb-4">{game.description}</p>
                  <Badge 
                    className={`w-full justify-center ${
                      game.status === 'Released' 
                        ? 'bg-green-600/20 text-green-300 border-green-500/30' 
                        : game.status === 'Coming Soon'
                        ? 'bg-yellow-600/20 text-yellow-300 border-yellow-500/30'
                        : 'bg-blue-600/20 text-blue-300 border-blue-500/30'
                    }`}
                  >
                    {game.status}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="text-purple-400">Touch</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Ready to join our gaming community? Let's create something amazing together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6 rounded-full"
            >
              Join Our Team
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-purple-500 text-purple-300 hover:bg-purple-500/10 text-lg px-8 py-6 rounded-full"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-purple-500/30">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            SHAYAN
          </div>
          <p className="text-gray-400 mb-6">
            Crafting the future of gaming, one pixel at a time.
          </p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Discord</a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">YouTube</a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}