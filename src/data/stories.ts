import type { ImageName } from "./images";

export type Story = { quote: string; name: string; meta: string; image: ImageName; alt: string };

export const stories: Story[] = [
  {
    quote: "Dr. Raman spent forty minutes on my first visit and caught a thyroid issue two other clinics had missed. For the first time, I feel like someone is actually keeping track of me.",
    name: "Elena Moreno",
    meta: "Patient since 2022 · Sellwood clinic",
    image: "patient-elena",
    alt: "Elena Moreno in a mustard sweater, resting her chin on her hand",
  },
  {
    quote: "Dr. Ellery changed one thing at a time and explained each one. A year later my blood pressure is steady, and I understand why. Nobody had ever drawn me the picture before.",
    name: "Theo Bannister",
    meta: "Patient since 2023 · Sellwood clinic",
    image: "patient-theo",
    alt: "Theo Bannister smiling in a navy jacket",
  },
  {
    quote: "My daughter used to cry in the parking lot. Dr. Cho let her listen to his heart first. Now she asks when we are going back, and I get my questions answered too.",
    name: "Luis Ortega",
    meta: "Parent since 2024 · Pearl District clinic",
    image: "patient-luis",
    alt: "Luis Ortega in a dark jacket and light blue shirt",
  },
  {
    quote: "I wrote eleven questions on an envelope and we went through all eleven. The price at the desk was the price on the website. At my age you learn to notice both.",
    name: "Ruth Halvorsen",
    meta: "Patient since 2021 · Pearl District clinic",
    image: "patient-ruth",
    alt: "Ruth Halvorsen with long gray hair and a beige cardigan",
  },
];
