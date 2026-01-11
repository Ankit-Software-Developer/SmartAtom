'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Zap, 
  Shield, 
  Users, 
  Building2, 
  Smartphone, 
  BarChart3, 
  Clock,
  ChevronRight,
  Play,
  CheckCircle2,
  Award,
  Cloud,
  Battery,
  Sun,
  Moon
} from 'lucide-react';

export default function Home() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [stats, setStats] = useState({
    users: 0,
    energySaved: 0,
    devices: 0
  });

  useEffect(() => {
    // Animated counter effect
    const interval = setInterval(() => {
      setStats(prev => ({
        users: prev.users < 1542 ? prev.users + 10 : 1542,
        energySaved: prev.energySaved < 1250 ? prev.energySaved + 25 : 1250,
        devices: prev.devices < 8900 ? prev.devices + 100 : 8900
      }));
    }, 30);

    // Auto-rotate features
    const featureInterval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % features.length);
    }, 4000);

    return () => {
      clearInterval(interval);
      clearInterval(featureInterval);
    };
  }, []);

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-time Control",
      description: "Turn devices on/off instantly from anywhere with our responsive web and mobile apps.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Smart Analytics",
      description: "Track energy consumption, identify patterns, and optimize usage with AI-powered insights.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Automated Schedules",
      description: "Set routines and schedules for your devices to save energy automatically.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise Security",
      description: "Bank-level encryption and multi-factor authentication for complete peace of mind.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />

        <div className="relative px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              {/* Logo & Tagline */}
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                    <Zap className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                  </div>
                </div>
                <div className="text-left">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    SmartAtom
                  </h1>
                  <p className="text-gray-600 font-medium">Smart Energy Management</p>
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Control Your Home Energy
                <span className="block text-4xl md:text-5xl text-blue-600">Like Never Before</span>
              </h1>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
                A complete SaaS platform to monitor, control, and optimize energy usage across multiple buildings 
                from a single dashboard. Save up to 30% on electricity bills.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <Link
                  href="/auth/login"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Get Started Free
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <button className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-lg transition-all">
                  <Play className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>

              {/* Live Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">{stats.users.toLocaleString()}+</p>
                      <p className="text-gray-600">Happy Users</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                      <Battery className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">{stats.energySaved.toLocaleString()} MWh</p>
                      <p className="text-gray-600">Energy Saved</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">{stats.devices.toLocaleString()}+</p>
                      <p className="text-gray-600">Devices Connected</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for
              <span className="text-blue-600"> Smart Energy Management</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From individual homes to multi-building complexes, SmartAtom provides complete control
            </p>
          </div>

          {/* Interactive Feature Showcase */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setActiveFeature(index)}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${activeFeature === index ? 'border-blue-500 bg-blue-50 shadow-lg' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center flex-shrink-0`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                    {activeFeature === index && (
                      <div className="ml-auto">
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Feature Visualization */}
            <div className="relative h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl border border-gray-200 p-8">
                {activeFeature === 0 && (
                  <div className="animate-fade-in">
                    <div className="flex justify-center mb-8">
                      <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center shadow-xl">
                          <Zap className="w-16 h-16 text-white" />
                        </div>
                        <div className="absolute -top-2 -left-2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                          <div className="w-4 h-4 bg-white rounded-full" />
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <h4 className="text-2xl font-bold text-gray-900 mb-2">Live Control Panel</h4>
                      <p className="text-gray-600">Control devices with a single tap</p>
                    </div>
                  </div>
                )}
                {activeFeature === 1 && (
                  <div className="animate-fade-in">
                    <div className="space-y-4">
                      <div className="h-4 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" style={{ width: '85%' }} />
                      <div className="h-4 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" style={{ width: '60%' }} />
                      <div className="h-4 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full" style={{ width: '45%' }} />
                    </div>
                    <div className="text-center mt-8">
                      <h4 className="text-2xl font-bold text-gray-900 mb-2">Energy Analytics</h4>
                      <p className="text-gray-600">Detailed consumption reports</p>
                    </div>
                  </div>
                )}
                {/* Add other feature visualizations similarly */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Simple Setup, <span className="text-blue-600">Powerful Control</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <Building2 className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-4 border-blue-500 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  1
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Register Buildings</h3>
              <p className="text-gray-600">Add your home or apartment buildings to the platform</p>
            </div>
            <div className="text-center p-6">
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Smartphone className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-4 border-purple-500 rounded-full flex items-center justify-center text-purple-600 font-bold">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Connect Devices</h3>
              <p className="text-gray-600">Pair your smart switches and devices with our system</p>
            </div>
            <div className="text-center p-6">
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                  <Cloud className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-4 border-green-500 rounded-full flex items-center justify-center text-green-600 font-bold">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Monitor & Control</h3>
              <p className="text-gray-600">Manage everything from web or mobile dashboard</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Trusted by <span className="text-blue-600">Thousands</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Reduced our apartment complex's energy bill by 28% in just 3 months.",
                author: "Sarah Chen",
                role: "Property Manager, Green Valley Apartments",
                avatar: "SC"
              },
              {
                quote: "The mobile app is so intuitive. Controlling my home devices has never been easier.",
                author: "Michael Rodriguez",
                role: "Home Owner",
                avatar: "MR"
              },
              {
                quote: "As a super admin, I can monitor multiple buildings from one dashboard. Game changer!",
                author: "David Park",
                role: "Facility Director, Sky Towers",
                avatar: "DP"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Energy Management?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of users who are already saving energy and money with SmartAtom
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-blue-600 bg-white rounded-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Start Free Trial
              <ChevronRight className="w-5 h-5" />
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10 transition-all"
            >
              Book a Demo
            </Link>
          </div>
          <p className="text-blue-200 mt-6">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-6 md:mb-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">SmartAtom</h3>
                <p className="text-sm">Smart Energy Management System</p>
              </div>
            </div>
            <div className="flex gap-8">
              <Link href="/auth/login" className="text-white hover:text-blue-300 transition">
                Login
              </Link>
              <Link href="#" className="text-white hover:text-blue-300 transition">
                Privacy
              </Link>
              <Link href="#" className="text-white hover:text-blue-300 transition">
                Terms
              </Link>
              <Link href="#" className="text-white hover:text-blue-300 transition">
                Contact
              </Link>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>© {new Date().getFullYear()} SmartAtom. All rights reserved.</p>
            <p className="mt-2">Built with Next.js 14 • Tailwind CSS • .NET Backend</p>
          </div>
        </div>
      </footer>
    </main>
  );
}