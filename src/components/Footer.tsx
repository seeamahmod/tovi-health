import { Fragment } from "react";
import { Link } from "react-router-dom";
import { footerNav, legalNav } from "../data/nav";
import { Logo } from "./Logo";
import { Divider } from "./ui";

const footerLink = "transition-colors duration-500 hover:text-green";

export function Footer() {
  return (
    <footer data-section="12" className="overflow-hidden bg-sand pt-16 lg:pt-24">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-[minmax(360px,1fr)_repeat(3,200px)] lg:gap-10 desk:gap-20">
          <div className="grid max-w-[360px] content-start gap-5 md:col-span-3 lg:col-span-1">
            <div className="-my-1.5">
              <Logo />
            </div>
            <p className="t-body">Unhurried family medicine, pediatrics and diagnostics for Portland, Oregon — two clinics, one open every day.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:contents">
            {footerNav.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="t-label text-faint">{column.title}</h2>
                <ul className="mt-2 lg:mt-[7px]">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className={`block py-2.5 lg:py-[7px] ${footerLink}`}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <Divider className="mt-12 lg:mt-[49px]" />
        <div className="t-small mt-8 flex flex-col gap-x-8 gap-y-3 text-muted lg:mt-14 lg:flex-row lg:items-start lg:justify-between">
          <p>© 2026 Tovi Health PC. All rights reserved.</p>
          <p>Concept website, not a real clinic. Designed and developed by Seeam Ahmod.</p>
          <p className="flex flex-wrap items-center gap-x-1.5">
            {legalNav.map((link, i) => (
              <Fragment key={link.to}>
                {i > 0 && <span aria-hidden>·</span>}
                <Link to={link.to} className={`${footerLink} max-lg:py-2`}>
                  {link.label}
                </Link>
              </Fragment>
            ))}
          </p>
        </div>
      </div>
      <div aria-hidden className="relative mt-14 h-[14.3vw] overflow-hidden lg:mt-[118px]">
        <p data-rise className="absolute top-[-2.75vw] left-[-0.56vw] text-[22.9vw] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap text-green">
          tovi health
        </p>
      </div>
    </footer>
  );
}
