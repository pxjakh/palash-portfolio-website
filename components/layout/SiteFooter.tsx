import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p>© 2026 {profile.name}</p>
        <a href="#top" className="py-2 hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
