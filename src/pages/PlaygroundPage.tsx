import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EngineeringPlayground } from '../components/EngineeringPlayground';

export function PlaygroundPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="main-content" className="bg-black text-white">
      <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] hover:text-[#CFF56A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>
      </div>
      <EngineeringPlayground />
    </main>
  );
}
