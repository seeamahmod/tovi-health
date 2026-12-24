import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cx } from "./ui";

type Crumb = { label: string; to: string };
type Props = { current: string; trail?: Crumb[]; title: string; accent?: string; lead?: string; aside?: ReactNode; children?: ReactNode; className?: string };

/** Opening of every inner page: breadcrumb, the only h1, a lead and an optional right column. */
export function PageIntro({ current, trail = [], title, accent, lead, aside, children, className }: Props) {
  return (
    <section className={cx("pt-28 pb-14 md:pt-34 lg:pt-41 lg:pb-20", className)}>
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-20">
        <div className="grid justify-items-start gap-6 lg:max-w-[820px]">
          <Breadcrumbs trail={[{ label: "Home", to: "/" }, ...trail]} current={current} />
          <h1 data-breathe className="t-page text-balance">
            {title} {accent && <em>{accent}</em>}
          </h1>
          {lead && <p className="t-lead max-w-[600px]">{lead}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}

function Breadcrumbs({ trail, current }: { trail: Crumb[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="t-small font-medium text-muted">
      <ol className="flex flex-wrap items-center gap-x-2">
        {trail.map((crumb) => (
          <Fragment key={crumb.to}>
            <li>
              <Link to={crumb.to} className="block py-1.5 transition-colors duration-500 hover:text-green">
                {crumb.label}
              </Link>
            </li>
            <li aria-hidden className="text-faint">
              /
            </li>
          </Fragment>
        ))}
        <li aria-current="page" className="py-1.5 text-green">
          {current}
        </li>
      </ol>
    </nav>
  );
}
