import { useEffect, useState } from 'react';
import { checkHealth } from '../services/api';

function Landing() {
  const [apiStatus, setApiStatus] = useState({ loading: true, connected: false, message: '' });

  useEffect(() => {
    checkHealth()
      .then((data) => {
        setApiStatus({
          loading: false,
          connected: true,
          message: data.message || 'API connected',
        });
      })
      .catch(() => {
        setApiStatus({
          loading: false,
          connected: false,
          message: 'Unable to reach the API. Start the server on port 5000.',
        });
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-semibold tracking-tight">PrepBot</span>
          <span className="text-sm text-slate-400">InterviewIQ AI</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-violet-400">
            AI Mock Interview Platform
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight">
            Practice interviews with AI-powered voice and feedback
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-300">
            Upload your resume, start a mock interview, and get personalized scores
            on communication, technical skills, and confidence.
          </p>

          <div className="inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                apiStatus.loading
                  ? 'animate-pulse bg-yellow-400'
                  : apiStatus.connected
                    ? 'bg-emerald-400'
                    : 'bg-red-400'
              }`}
            />
            <span className="text-slate-300">
              {apiStatus.loading ? 'Checking API...' : apiStatus.message}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Landing;
