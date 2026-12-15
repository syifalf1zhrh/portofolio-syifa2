import { issue, navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="kicker text-paper/60">The last page</p>
          <p className="mt-3 font-display text-6xl leading-[0.85] tracking-[-0.03em] uppercase">{issue.magazine}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/75">
            Issue {issue.number}, {issue.place}. A personal editorial portfolio for {profile.name}. Content reflects real coursework, practicum, and student projects.
          </p>
        </div>
        <div className="md:col-span-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
            {navigation.map((item) => (
              <li key={item.id}>
                <a className="kicker text-paper/70 line-link hover:text-paper" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className="kicker text-paper line-link hover:text-paper" href="/admin/">
                Edit content
              </a>
            </li>
          </ul>
          <p className="mt-6 font-note text-4xl text-paper/80 md:text-right">Thank you for reading.</p>
        </div>
      </div>
    </footer>
  );
}
