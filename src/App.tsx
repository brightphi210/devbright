import { useEffect, useState } from 'react';
import Home from './pages/Home';

function App() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => Math.min(p + 5, 100));
    }, 60);
    return () => clearInterval(timer);
  }, []);

  if (progress < 100) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-5 bg-white text-slate-900 font-mono">
        <p className="text-xs tracking-[0.3em] uppercase text-[#0e7490]">Initialising grid</p>
        <div
          role="progressbar"
          aria-label="Loading"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="w-64 h-4 border-2 border-[#0e7490] p-0.5"
        >
          <div className="h-full bg-[#0e7490]" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-xs text-slate-500">{progress}%</p>
      </div>
    );
  }

  return <Home />;
}

export default App;