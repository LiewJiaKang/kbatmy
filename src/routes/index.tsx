import { createFileRoute } from '@tanstack/react-router'
import Navbar from '#/components/navigation-bar'
import { ChevronDown } from "@primeicons/react/chevron-down";
import { Badge } from '@primereact/ui/badge';
import { Card } from "@primereact/ui/card";
import { Button } from '@primereact/ui/button';
import { Divider } from "@primereact/ui/divider";
import { useEffect, useRef, useState } from 'react';
import { m } from '#/paraglide/messages';

export const Route = createFileRoute('/')({ component: Home })

function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-24 sm:px-6">

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center mt-16">

        {/* Hero text */}
        <div className="flex max-w-3xl flex-col items-center gap-4">

          <h1 className="text-center font-serif text-6xl text-primary sm:text-7xl md:text-8xl">
            Kbat.my
          </h1>

          <p className="max-w-2xl text-center text-lg leading-relaxed text-surface-600 dark:text-surface-300 sm:text-xl md:text-2xl">
            {m.ui_home_description()}
          </p>
        </div>

        <Badge size="large" className="mt-4 mb-6">{m.ui_created_by_batch()}</Badge>

        <div className="w-full max-w-5xl">
          <div className="overflow-hidden rounded-xl border border-surface-200 bg-surface-0 shadow-xl dark:border-surface-700 dark:bg-surface-900">

            <div className="flex items-center gap-2 border-b border-surface-200 px-4 py-3 dark:border-surface-700">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-red-400" />
                <span className="size-2.5 rounded-full bg-yellow-400" />
                <span className="size-2.5 rounded-full bg-green-400" />
              </div>


              <Badge severity='secondary' size='large' className="w-full">https://dashboard.kbat.my/</Badge>
            </div>

            <div className="flex aspect-video items-center justify-center bg-surface-50 dark:bg-surface-800">
              <p className="text-sm text-surface-400">
                {m.ui_screenshot_placeholder()}
              </p>
            </div>

          </div>
        </div>

      </div>

      <button
        onClick={() => {
          document.getElementById("features")?.scrollIntoView({
            behavior: "smooth",
          });
        }}
        aria-label={m.ui_scroll_to_explore()}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-surface-500 transition-colors hover:text-primary"
      >
        <span className="text-xs tracking-widest uppercase">
          {m.ui_scroll_to_explore()}
        </span>
        <ChevronDown className="size-5 animate-bounce" />
      </button>

    </section>
  );
}

function Counter({
  value,
  suffix = "",
  start,
}: {
  value: number;
  suffix?: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let animationFrame: number;
    let startTime: number | null = null;
    const duration = 1800;

    function animate(timestamp: number) {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(eased * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    }

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, value]);

  return (
    <>
      {count.toLocaleString()}
      {suffix}
    </>
  );
}

export default function Statistics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const stats = [
    { label: m.ui_practice_questions(), value: 10000, suffix: "+" },
    { label: m.ui_subjects(), value: 13, suffix: "+" },
    { label: m.ui_topics(), value: 100, suffix: "+" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const element = sectionRef.current;

    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="grid grid-cols-1 gap-8 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <h3 className="font-serif text-4xl text-primary tabular-nums">
            <Counter
              value={stat.value}
              suffix={stat.suffix}
              start={isVisible}
            />
          </h3>

          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

function Features() {
  const features = [
    {
      title: m.ui_feature_lorem_ipsum(),
      subtitle: m.ui_lorem_ipsum_subtitle(),
      description: m.ui_lorem_ipsum_description(),
      href: "/feature-1",
    },
    {
      title: m.ui_feature_lorem_ipsum(),
      subtitle: m.ui_ut_enim_subtitle(),
      description: m.ui_ut_enim_description(),
      href: "/feature-2",
    },
    {
      title: m.ui_feature_lorem_ipsum(),
      subtitle: m.ui_duis_subtitle(),
      description: m.ui_duis_description(),
      href: "/feature-3",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="font-serif text-4xl">{m.ui_features()}</h2>
        <p>{m.ui_features_intro()}</p>
      </div>

      <Statistics />

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <Card.Root key={feature.href}>
            <Card.Body className="rounded-md bg-surface-50 dark:bg-surface-800">
              <Card.Caption>
                <Card.Title>{feature.title}</Card.Title>
                <Card.Subtitle>{feature.subtitle}</Card.Subtitle>
              </Card.Caption>

              <Card.Content>
                {feature.description}
              </Card.Content>

              <Card.Footer>
                <Button as="a" href={feature.href}>
                  {m.ui_explore()}
                </Button>
              </Card.Footer>
            </Card.Body>
          </Card.Root>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = [
    {
      title: m.ui_platform(),
      links: [
        { label: m.ui_home(), href: "/" },
        { label: m.ui_features(), href: "/#features" },
        { label: m.ui_about(), href: "/#about" },
      ],
    },
    {
      title: m.ui_resources(),
      links: [
        { label: m.ui_subjects(), href: "/subjects" },
        { label: m.ui_practice(), href: "/practice" },
        { label: m.ui_resources(), href: "/resources" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-surface-50 dark:bg-surface-800">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          <div>
            <h2 className="font-serif text-3xl text-primary">
              Kbat.my
            </h2>

            <p className="mt-3 max-w-sm">
              {m.ui_footer_description()}
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-semibold">
                {group.title}
              </h3>

              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <Divider />

        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          <p className="text-sm">
            © {new Date().getFullYear()} Kbat.my. {m.ui_all_rights_reserved()}
          </p>

          <p className="text-sm">
            {m.ui_made_by_batch()}
          </p>
        </div>

      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="w-full h-full min-h-screen bg-surface-0 dark:bg-surface-900">
      <Navbar />
      <Hero />
      <section id="features" className="min-h-screen scroll-mt-6">
        <Features />
      </section>
      <Footer />
    </div>
  )
}
