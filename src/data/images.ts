import sizes from "./image-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default" });
const url = (name: string) => files[`../assets/img/${name}.webp`];

export type ImageName = keyof typeof sizes;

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
