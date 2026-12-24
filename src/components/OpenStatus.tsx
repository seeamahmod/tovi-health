import type { Clinic } from "../data/locations";
import { useClientValue } from "../lib/hooks";
import { openStatus } from "../lib/openings";
import { Tag } from "./ui";

/** Reads the Portland clock after mount. The server HTML shows a neutral label. */
export function OpenStatus({ clinic }: { clinic: Clinic }) {
  const status = useClientValue(() => openStatus(clinic));
  const open = status?.open;
  return (
    <Tag tone={status && !open ? "sand" : "mint"} className="shrink-0">
      {open ? <span className="live-dot mr-px text-live" /> : <span className="mr-px size-2 rounded-full bg-faint" />}
      {status?.label ?? "Hours below"}
    </Tag>
  );
}
