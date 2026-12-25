import sizes from "./image-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default" });
const url = (name: string) => files[`../assets/img/${name}.webp`];

export type ImageName = keyof typeof sizes;

/** Object-position that keeps heads whole in any frame, for photos that get cropped. */
const focus: Partial<Record<ImageName, string>> = {
  "careers-nurse": "50% 0%",
  "guide-blood-pressure": "50% 0%",
  "guide-fever": "50% 15%",
  "guide-first-visit": "50% 22%",
  "guide-skin-check": "50% 0%",
  "guide-sleep": "50% 15%",
  "patient-elena": "50% 8%",
  "patient-luis": "50% 4%",
  "patient-theo": "50% 10%",
  "service-lab": "75% 16%",
  "service-mental": "50% 62%",
  "service-skin": "50% 14%",
  "service-womens": "50% 4%",
};

export const focusStyle = (name: ImageName) => (focus[name] ? { objectPosition: focus[name] } : undefined);

export function image(name: ImageName) {
  const { width, height } = sizes[name];
  const small = url(`${name}-sm`);
  return {
    src: url(name),
    srcSet: small ? `${small} 720w, ${url(name)} ${width}w` : undefined,
    width,
    height,
  };
}
