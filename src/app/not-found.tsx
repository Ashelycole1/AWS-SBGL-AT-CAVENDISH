import { RouteButton } from "@/components/LinkButton";
import { Container } from "@/components/SectionHeading";
import { Terminal } from "@/components/Terminal";

export default function NotFound() {
  return (
    <section className="py-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-sm text-accent-ink">404 · page not found</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">This page isn’t here</h1>
          <p className="mt-4 text-lg text-muted">The address may be mistyped, or the page may have moved.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <RouteButton href="/" variant="solid">
              Go home
            </RouteButton>
            <RouteButton href="/events">See events</RouteButton>
          </div>
        </div>
        <Terminal />
      </Container>
    </section>
  );
}
