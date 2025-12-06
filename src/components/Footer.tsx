import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-applause-dark text-white border-t border-white/10 pt-20 pb-10 px-6 md:px-10">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-4">
        
        {/* Branding & Credit */}
        <div className="col-span-1 flex flex-col justify-between h-full">
          <div>
            <h3 className="font-sans font-bold text-2xl tracking-tighter text-white mb-4">/ joel /</h3>
            <p className="text-gray-500 text-sm mb-4 font-sans">
               © {new Date().getFullYear()} Joel&apos;s Portfolio.
               <br />Based in India.
            </p>
          </div>
          
          {/* CREDIT LINE */}
          <div className="mt-6 md:mt-0">
             <p className="text-gray-600 text-[5px] tracking-wider font-serif">
              Design inspired by <a href="https://applause.dev" target="_blank" className="hover:text-emerald-500 underline decoration-dotted transition-colors">Applause</a>
            </p>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="col-span-1">
          <h4 className="font-serif text-xs text-emerald-500 mb-6 tracking-widest uppercase">Explore</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400 font-sans">
            <li><Link href="/" className="hover:text-emerald-500 transition-colors">Home</Link></li>
            <li><Link href="#" className="hover:text-emerald-500 transition-colors">About Me</Link></li>
            <li><Link href="#" className="hover:text-emerald-500 transition-colors">My Projects</Link></li>
          </ul>
        </div>

        <div className="col-span-1">
          <h4 className="font-serif text-xs text-emerald-500 mb-6 tracking-widest uppercase">Connect</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400 font-sans">
            <li><Link href="#" className="hover:text-emerald-500 transition-colors">LinkedIn</Link></li>
            <li><Link href="#" className="hover:text-emerald-500 transition-colors">GitHub</Link></li>
            <li><Link href="#" className="hover:text-emerald-500 transition-colors">Twitter / X</Link></li>
          </ul>
        </div>

         <div className="col-span-1">
          <h4 className="font-serif text-xs text-emerald-500 mb-6 tracking-widest uppercase">Contact</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400 font-sans">
            <li><a href="mailto:joel@example.com" className="hover:text-emerald-500 transition-colors">joel@example.com</a></li>
          </ul>
        </div>

      </div>
    </footer>
  );
}