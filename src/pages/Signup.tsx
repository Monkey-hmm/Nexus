import { useState } from 'react';
import { Link } from 'react-router';
import { Github, Chrome } from 'lucide-react';
import { config } from '../types/config';

export default function Signup() {
  const data = config.auth.signup;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5B4DFF] text-white font-bold text-lg">
              {config.brand.siteName[0]}
            </div>
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-gray-900">{data.title}</h1>
          <p className="mt-2 text-sm text-gray-500">{data.subtitle}</p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-gray-700">{data.nameLabel}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={data.namePlaceholder}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-[#5B4DFF] focus:outline-none focus:ring-1 focus:ring-[#5B4DFF]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{data.emailLabel}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={data.emailPlaceholder}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-[#5B4DFF] focus:outline-none focus:ring-1 focus:ring-[#5B4DFF]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{data.passwordLabel}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={data.passwordPlaceholder}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-[#5B4DFF] focus:outline-none focus:ring-1 focus:ring-[#5B4DFF]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#5B4DFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4A3EE6] transition-colors"
          >
            {data.submit}
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">{data.divider}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Chrome size={16} />
              {data.socialGoogle}
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Github size={16} />
              {data.socialGithub}
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          {data.switchText}{' '}
          <Link to={data.switchHref} className="font-semibold text-[#5B4DFF] hover:text-[#4A3EE6] transition-colors">
            {data.switchLink}
          </Link>
        </p>
      </div>
    </div>
  );
}
