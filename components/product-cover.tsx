"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { categoryUrl, type Category } from "@/lib/site";
import { Icon } from "./ui/elements";

const photos: {
  image: string;
  name: string;
  category: Category;
  alt: string;
}[] = [
  {
    image: "buds",
    name: "Wireless earbuds",
    category: "audio",
    alt: "Yellow wireless earbuds with transparent stems on textured black leather",
  },
  {
    image: "leather",
    name: "Phone cases",
    category: "mobile",
    alt: "Burgundy leather phone case on a charging stand",
  },
  {
    image: "connector",
    name: "USB-C cables",
    category: "power",
    alt: "Close-up of a USB-C connector",
  },
  {
    image: "sensors",
    name: "Robotics kits",
    category: "toys",
    alt: "Wheeled robot kit with two round sensors under blue and red light",
  },
];

export function ProductCover() {
  const [current, setCurrent] = useState(0);
  const start = useRef<[number, number] | null>(null);
  const photo = photos[current];
  function shift(step: number) {
    setCurrent((n) => (n + photos.length + step) % photos.length);
  }
  return (
    <div
      className="cover"
      role="region"
      aria-label="Product photography"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        const point = e.touches[0];
        start.current = [point.clientX, point.clientY];
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const point = e.changedTouches[0];
        const dx = point.clientX - start.current[0],
          dy = point.clientY - start.current[1];
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
          shift(dx > 0 ? -1 : 1);
        start.current = null;
      }}
    >
      {photos.map((p, i) => (
        <Image
          key={p.image}
          className={"cover-image " + p.image + (i === current ? " on" : "")}
          aria-hidden={i !== current}
          src={"/images/" + p.image + ".webp"}
          alt={p.alt}
          fill
          sizes="(max-width: 760px) 140vw, (max-width: 1090px) 105vw, 87vw"
          preload={i === 0}
        />
      ))}
      <div className="cover-base">
        <div className="caption" aria-live="polite" aria-atomic="true">
          <span className="count">
            {String(current + 1).padStart(2, "0")} <span>/</span>{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <Link href={categoryUrl(photo.category)}>
            {photo.name}
            <Icon name="diagonal" size={17} />
          </Link>
        </div>
        <div className="turn">
          <button
            type="button"
            onClick={() => shift(-1)}
            aria-label="Previous photo"
          >
            <Icon name="back" size={21} />
          </button>
          <button
            type="button"
            onClick={() => shift(1)}
            aria-label="Next photo"
          >
            <Icon name="arrow" size={21} />
          </button>
        </div>
      </div>
    </div>
  );
}
