import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { type AppConfig } from '../../types/config';

interface CodeDemoProps {
  data: AppConfig['codeDemo'];
  config: AppConfig;
}

export default function CodeDemo({ data }: CodeDemoProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(data.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#1E1E1E] shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <span className="text-xs text-gray-400">{data.fileName}</span>
            <button
              onClick={handleCopy}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
            <code className="text-green-400">
              {data.codeSnippet.split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="mr-4 w-6 shrink-0 text-right text-gray-600 select-none">
                    {i + 1}
                  </span>
                  <span className="text-gray-300">{line}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
