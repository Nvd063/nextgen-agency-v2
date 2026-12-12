export const projects = Array.from(
  { length: 30 },
  (_, index) => ({
    id: index + 1,
    title: `Project Reference ${String(index + 1).padStart(2, "0")}`,
    category: "Digital Experience",
    image: `/images/previews/${index + 1}.webp`,
  })
);