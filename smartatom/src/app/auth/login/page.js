'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Zap, 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  Building2, 
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Shield
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [loginType, setLoginType] = useState('user'); // 'user' or 'superadmin'

  // Demo credentials
  const demoCredentials = {
    user: { email: 'user@Smartatom.io', password: 'Smartatom123' },
    superadmin: { email: 'admin@SmartAtom.io', password: 'admin123' }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Demo validation
    if (loginType === 'superadmin' && 
        formData.email === demoCredentials.superadmin.email) {
      router.push('/superadmin/dashboard');
    } else if (loginType === 'user' && 
               formData.email === demoCredentials.user.email) {
      router.push('/user/dashboard');
    } else {
      // Auto-login with demo credentials for any email
      if (formData.email.includes('admin')) {
        router.push('/superadmin/dashboard');
      } else {
        router.push('/user/dashboard');
      }
    }

    setIsLoading(false);
  };

  const handleDemoLogin = (type) => {
    setLoginType(type);
    setFormData({
      ...formData,
      email: demoCredentials[type].email,
      password: demoCredentials[type].password
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8">
        {/* Left Side - Brand & Info */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-10 text-white">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Zap className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">SmartAtom</h1>
                <p className="text-blue-100">Smart Energy Management</p>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-3xl font-bold mb-6">
                Control Your Energy,<br />
                <span className="text-blue-200">Anytime, Anywhere</span>
              </h2>
              
              <div className="space-y-4">
                {[
                  { icon: Smartphone, text: 'Control devices from web & mobile' },
                  { icon: Building2, text: 'Manage multiple buildings' },
                  { icon: Shield, text: 'Enterprise-grade security' },
                  { icon: CheckCircle2, text: 'Real-time monitoring & alerts' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto pt-10 border-t border-white/20">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">1.5K+</div>
                <div className="text-sm text-blue-200">Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold">89</div>
                <div className="text-sm text-blue-200">Buildings</div>
              </div>
              <div>
                <div className="text-2xl font-bold">8.9K</div>
                <div className="text-sm text-blue-200">Devices</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md">
            {/* Mobile Brand Header */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900">SmartAtom</h1>
                <p className="text-gray-600">Smart Energy Management</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                <p className="text-gray-600 mt-2">Sign in to your account</p>
              </div>

              {/* Login Type Selector */}
              <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => setLoginType('user')}
                  className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                    loginType === 'user' 
                      ? 'bg-white shadow-sm text-blue-600' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Home User
                </button>
                <button
                  type="button"
                  onClick={() => setLoginType('superadmin')}
                  className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                    loginType === 'superadmin' 
                      ? 'bg-white shadow-sm text-purple-600' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Super Admin
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <Link 
                      href="/auth/forgot-password" 
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember-me"
                    checked={formData.rememberMe}
                    onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Remember me for 30 days
                  </label>
                </div>

                {error && (
                  <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                    <div className="flex items-center">
                      <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </>
                  ) : (
                    'Sign in to Dashboard'
                  )}
                </button>

                {/* Demo Login Buttons */}
                {/* <div className="space-y-3">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">Quick Demo Access</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('user')}
                      className="flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">Home User Demo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('superadmin')}
                      className="flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                    >
                      <Building2 className="w-4 h-4" />
                      <span className="text-sm">Admin Demo</span>
                    </button>
                  </div>
                </div> */}
              </form>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-center text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link 
                    href="/auth/register" 
                    className="font-medium text-blue-600 hover:text-blue-500"
                  >
                    Sign up for free
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}