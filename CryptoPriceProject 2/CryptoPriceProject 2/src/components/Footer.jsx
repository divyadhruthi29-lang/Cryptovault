// src/components/Footer.jsx
// ─────────────────────────────────────────────────────────────
// Simple dark footer with links and copyright.
// ─────────────────────────────────────────────────────────────

// Static data stored outside the component.
// Storing this outside prevents it from being recreated every time the component renders.
const FOOTER_LINKS = {
  Product:  ['Markets', 'Portfolio', 'Alerts', 'API'],
  Company:  ['About', 'Blog', 'Careers', 'Press'],
  Support:  ['Docs', 'Help Center', 'Status', 'Contact'],
  Legal:    ['Privacy', 'Terms', 'Cookies'],
}

/**
 * Footer Component
 * A purely presentational component with no state or props.
 */
export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-dark-800/50 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8 mb-10">
          
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-400 to-accent-green flex items-center justify-center">
                <span className="text-white text-xs font-black">₿</span>
              </div>
              <span className="font-bold text-white">CryptoVault</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Your premium real-time crypto dashboard. Track, analyse, and grow.
            </p>
          </div>

          {/* 
            Link columns
            We use `Object.entries()` to convert our `FOOTER_LINKS` object into an array of key-value pairs.
            For example: [['Product', ['Markets', ...]], ['Company', ['About', ...]]]
            This allows us to use `.map()` to dynamically render a column for each group.
          */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            // `group` acts as our unique key here (e.g., "Product")
            <div key={group}>
              <h3 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">{group}</h3>
              <ul className="space-y-2.5">
                {/* Nested map to render the individual links inside the group */}
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          {/* Using JavaScript's Date object to automatically keep the copyright year up-to-date */}
          <span>© {new Date().getFullYear()} CryptoVault. All rights reserved.</span>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
              All systems operational
            </span>
            
            {/* Social icons map */}
            <div className="flex gap-3">
              {['𝕏', 'in', 'gh'].map((s) => (
                <a key={s} href="#" className="hover:text-slate-300 transition-colors font-bold">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
