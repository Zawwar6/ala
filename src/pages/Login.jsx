import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const correctEmail = 'info@helipakistan.com';
    const correctPassword = 'admin123';

    if (email === correctEmail && password === correctPassword) {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#757D8A] relative">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-[#344B91] flex justify-between px-10 py-6">
        <img src="/logo-left.png" alt="Heli Pakistan" className="h-10" />
        <div className="text-white text-right">
          <h2 className="text-4xl font-extrabold text-center ml-20 tracking-[8px]">KZK</h2>
          <p className="text-xl mr-1">ESTB-1994</p>
        </div>
      </div>

      {/* Login Box */}
      <div className="z-10 mt-30 w-[480px] h-[520px] bg-white rounded-2xl shadow-lg p-10">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">Login to your account</h2>
        <p className="text-sm text-center text-gray-500 mb-6">Welcome back! Time to login for continue.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address*</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="info@helipakistan.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password*</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="enter password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="text-center -mt-2">
            <a href="#" className="text-sm text-blue-700 underline">Forgot password?</a>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#314A93] cursor-pointer text-white py-2 rounded-md hover:bg-[#24376f] transition mt-2"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
