"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useConfig, useField } from "@payloadcms/ui";

// Same shapes as the map on the site (sections/projects/ProjectsMapHero.jsx),
// because the picture is cropped differently at each size.
const VIEWS = [
  { key: "lg", label: "Desktop", aspect: "1.95 / 1", maxWidth: 900 },
  { key: "md", label: "Tablet", aspect: "6 / 5", maxWidth: 560 },
  { key: "base", label: "Phone", aspect: "5 / 7", maxWidth: 320 },
] as const;

type ViewKey = (typeof VIEWS)[number]["key"];

const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n * 10) / 10));

function Picker({ view, image }: { view: (typeof VIEWS)[number]; image: string }) {
  const { value: x, setValue: setX } = useField<number | null>({ path: `mapPin.${view.key}.x` });
  const { value: y, setValue: setY } = useField<number | null>({ path: `mapPin.${view.key}.y` });
  const frame = useRef<HTMLDivElement>(null);
  const placed = typeof x === "number" && typeof y === "number";

  function place(event: PointerEvent) {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    setX(clamp(((event.clientX - box.left) / box.width) * 100));
    setY(clamp(((event.clientY - box.top) / box.height) * 100));
  }

  function nudge(event: KeyboardEvent) {
    const step = event.shiftKey ? 5 : 0.5;
    const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
    if (!move) return;
    event.preventDefault();
    setX(clamp((placed ? x : 50) + move[0]));
    setY(clamp((placed ? y : 50) + move[1]));
  }

  return (
    <div style={{ maxWidth: view.maxWidth }}>
      <div
        ref={frame}
        className="pin-map"
        style={{ aspectRatio: view.aspect }}
        role="application"
        tabIndex={0}
        aria-label={`${view.label} map. Click to place the pin, or use the arrow keys.`}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          place(event);
        }}
        onPointerMove={(event) => event.buttons === 1 && place(event)}
        onKeyDown={nudge}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" draggable={false} />
        {placed && <span className="pin-map__dot" style={{ left: `${x}%`, top: `${y}%` }} />}
      </div>
      <p className="pin-muted">
        {placed ? (
          <>
            {x}% from the left, {y}% from the top.{" "}
            <button
              type="button"
              className="pin-link"
              onClick={() => {
                setX(null);
                setY(null);
              }}
            >
              Remove from {view.label.toLowerCase()}
            </button>
          </>
        ) : (
          `No pin on ${view.label.toLowerCase()}. Click the map to place one.`
        )}
      </p>
    </div>
  );
}

export function MapPinPicker() {
  const { config } = useConfig();
  const [active, setActive] = useState<ViewKey>("lg");
  const [image, setImage] = useState("/project-home.png");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${config.routes.api}/globals/projectsPage?depth=1`, { signal: controller.signal })
      .then((res) => res.json())
      .then((page) => page?.mapImage?.url && setImage(page.mapImage.url))
      .catch(() => {}); // Keep the built-in map.
    return () => controller.abort();
  }, [config.routes.api]);

  return (
    <div className="pin-picker">
      <p>Click or drag to place the pin. The map is cropped differently on each screen size, so set all three.</p>
      <div className="pin-tabs" role="group" aria-label="Screen size">
        {VIEWS.map((view) => (
          <button
            key={view.key}
            type="button"
            className="pin-button"
            aria-pressed={active === view.key}
            onClick={() => setActive(view.key)}
          >
            {view.label}
          </button>
        ))}
      </div>
      {VIEWS.filter((view) => view.key === active).map((view) => (
        <Picker key={view.key} view={view} image={image} />
      ))}
    </div>
  );
}
