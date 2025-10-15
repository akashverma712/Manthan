import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", email);
    navigate("/dashboard");
  };

  return (
    <div className="flex justify-center items-center min-h-[90vh] bg-gradient-to-br from-indigo-100 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-[90%] max-w-md backdrop-blur-md bg-white/40 dark:bg-gray-800/60 rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700"
      >
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-400">
            {isRegister ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
            {isRegister
              ? "Join the NaCCER Innovation Platform"
              : "Sign in to continue your journey"}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={isRegister ? "register" : "login"}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: isRegister ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRegister ? -100 : 100 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-4"
          >
            {isRegister && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700/60 bg-white/60 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800 dark:text-gray-100"
                required
              />
            )}
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700/60 bg-white/60 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800 dark:text-gray-100"
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700/60 bg-white/60 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-800 dark:text-gray-100"
              required
            />

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg shadow-md transition-all"
            >
              {isRegister ? "Sign Up" : "Login"}
            </motion.button>
          </motion.form>
        </AnimatePresence>

        {/* Toggle between login and register */}
        <div className="text-center mt-6 text-gray-700 dark:text-gray-300 text-sm">
          {isRegister ? (
            <p>
              Already have an account?{" "}
              <button
                onClick={() => setIsRegister(false)}
                className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
              >
                Sign in
              </button>
            </p>
          ) : (
            <p>
              New here?{" "}
              <button
                onClick={() => setIsRegister(true)}
                className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
              >
                Create one
              </button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
