import Hero from "@/components/home/Hero";

export default function Home() {
  return (
    <main>
      <Hero />

      <section
        id="explore"
        className="section-container py-24"
      >
        <p className="text-primary text-sm tracking-widest">
          WHAT WE DO
        </p>

        <h2 className="mt-4 text-4xl font-bold md:text-6xl">
          Engineering the future.
        </h2>
      </section>
    </main>
  );
}