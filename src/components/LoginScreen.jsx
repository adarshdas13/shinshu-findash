import { DollarSign, User, Lock } from "lucide-react";

export default function LoginScreen({ onLogin }) {
  // Handle form submission
  const handleLogin = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-100 p-4 sm:p-6">
      <div className="w-full max-w-md p-6 sm:p-8 bg-white rounded-xl shadow-2xl">
        {/* Logo and Heading */}
        <div className="flex flex-col items-center mb-6 sm:mb-8 text-center">
          <div className="p-3 mb-3 bg-zinc-900 rounded-xl">
            <DollarSign className="text-white" size={28} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">
            Shinshu FinDash
          </h1>

          <p className="mt-1 text-sm sm:text-base text-zinc-600">
            Sign in to manage your budgets.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-700"
            >
              Email
            </label>

            <div className="relative mt-1 rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <User size={18} className="text-zinc-400" />
              </div>

              <input
                type="email"
                name="email"
                defaultValue="demo@findash.com"
                required
                className="block w-full py-2 pl-10 pr-3 text-sm border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-700"
            >
              Password
            </label>

            <div className="relative mt-1 rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock size={18} className="text-zinc-400" />
              </div>

              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password (any password)"
                required
                className="block w-full py-2 pl-10 pr-3 text-sm border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Login Button */}
          <div>
            <button
              type="submit"
              className="flex justify-center w-full px-4 py-2 text-sm font-medium text-white transition-colors duration-200 bg-zinc-900 border border-transparent rounded-md shadow-sm hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
