import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/20">
                <span className="text-xs font-bold tracking-widest text-foreground">B</span>
              </div>
              <span className="text-sm font-bold tracking-[0.2em] text-foreground">BMW</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The Ultimate Driving Machine. Sheer driving pleasure since 1916.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">Models</h4>
            <div className="flex flex-col gap-2">
              <Link to="/models" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Sedans</Link>
              <Link to="/models" className="text-sm text-muted-foreground transition-colors hover:text-foreground">SUVs</Link>
              <Link to="/models" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Electric</Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">Experience</h4>
            <div className="flex flex-col gap-2">
              <Link to="/innovation" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Innovation</Link>
              <Link to="/models" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Test Drive</Link>
              <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Configurator</Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">Connect</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Customer Support</span>
              <span className="text-sm text-muted-foreground">Dealership Locator</span>
              <span className="text-sm text-muted-foreground">BMW Financial Services</span>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © 2026 BMW. Redesign concept — not affiliated with BMW AG.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground">Privacy</span>
            <span className="text-xs text-muted-foreground">Terms</span>
            <span className="text-xs text-muted-foreground">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
