import { Link } from "react-router-dom";
import type { Doctor } from "../data/doctors";
import { clinicBySlug } from "../data/locations";
import { CheckOutline18, ClockOutline18 } from "./icons";
import { Photo, Tag } from "./ui";

export function AcceptingTag({ doctor }: { doctor: Doctor }) {
  const Glyph = doctor.accepting ? CheckOutline18 : ClockOutline18;
  return (
    <Tag tone={doctor.accepting ? "mint" : "sand"}>
      <Glyph aria-hidden className="size-4" />
      {doctor.status}
    </Tag>
  );
}

export function DoctorCard({ doctor, sizes, level: Heading = "h3" }: { doctor: Doctor; sizes: string; level?: "h2" | "h3" }) {
  return (
    <article className="group relative flex flex-col gap-5">
      <Photo name={doctor.image} alt={doctor.alt} sizes={sizes} parallax={0.97} className="aspect-[282/360] rounded-tile desk:aspect-auto desk:h-90" imgClassName="object-top" />
      <div className="grid gap-1.5">
        <Heading className="text-[22px] leading-7 font-medium tracking-[-0.02em] transition-colors duration-500 group-hover:text-green">
          <Link to={`/doctors/${doctor.slug}`} className="after:absolute after:inset-0">
            {doctor.name}
          </Link>
        </Heading>
        <p className="text-muted">
          {doctor.specialty} · {clinicBySlug(doctor.clinic)!.area}
        </p>
        <p className="t-small text-faint">Speaks {doctor.languages.join(" & ")}</p>
      </div>
      <AcceptingTag doctor={doctor} />
    </article>
  );
}
