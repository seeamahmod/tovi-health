import { BreathingPause } from "../components/BreathingPause";
import { ButtonLink, TextLink } from "../components/ui";

export function NotFound() {
  return (
    <section className="pt-32 pb-20 lg:pt-41 lg:pb-30">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="grid justify-items-start gap-6">
          <p className="t-label text-green">Page not found, error 404</p>
          <h1 data-breathe className="t-page">
            This page has <em>stepped out</em>
          </h1>
          <p className="t-lead max-w-[520px]">The address may have a typo, or the page has moved. Nothing is wrong on your side. Take a breath, then try one of these.</p>
          <ButtonLink to="/">Back to the home page</ButtonLink>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <TextLink to="/services">Services</TextLink>
            </li>
            <li>
              <TextLink to="/doctors">Doctors</TextLink>
            </li>
            <li>
              <TextLink to="/contact">Contact</TextLink>
            </li>
          </ul>
        </div>
        <div className="rounded-panel bg-mint px-5 py-10">
          <BreathingPause />
        </div>
      </div>
    </section>
  );
}
