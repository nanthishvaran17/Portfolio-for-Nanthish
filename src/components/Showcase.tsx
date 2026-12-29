"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ShieldCheck,
  Wallet,
  BarChart3,
} from "lucide-react";
import { stories } from "@/data/stories";

const slides = [stories[1], stories[2], stories[0]];
const chips = [
  ["4 platforms", "One review queue"],
  ["₹2,500", "Sample balance"],
  ["80%", "Sample attendance"],
];
export default function Showcase() {
  const [current, go] = useState(0);
  const start = useRef(0);
  const item = slides[current];
  const Icon = [ShieldCheck, Wallet, BarChart3][current];
  function change(by: number) {
    go((n) => (n + by + slides.length) % slides.length);
  }
  return (
    <div
      className="showcase"
      aria-label="Featured projects"
      role="region"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") change(-1);
        if (e.key === "ArrowRight") change(1);
      }}
    >
      <div
        className="scene"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 55) change(dx < 0 ? 1 : -1);
        }}
        onPointerMove={(e) => {
          if (
            e.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const node = e.currentTarget,
            r = node.getBoundingClientRect();
          node.style.setProperty(
            "--rx",
            (0.5 - (e.clientY - r.top) / r.height) * 9 + "deg",
          );
          node.style.setProperty(
            "--ry",
            ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg",
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--rx");
          e.currentTarget.style.removeProperty("--ry");
        }}
      >
        <div className="orbit" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="model" key={item.id}>
          <Link
            className="device"
            href={"/projects/" + item.slug}
            aria-label={"Read " + item.name + " case study"}
          >
            {current < 2 ? (
              <Image
                priority
                src={current === 0 ? "/nexus.png" : "/mestri.png"}
                width={current === 0 ? 390 : 540}
                height={current === 0 ? 866 : 1140}
                alt={item.name + " app interface"}
              />
            ) : (
              <div className="miniReport">
                <strong>Weekly contest</strong>
                <span>Sample dashboard</span>
                <b>48 / 60</b>
                <span>Students attended</span>
                <div>
                  {[12, 9, 18, 22, 15, 24, 30].map((h, i) => (
                    <i key={i} style={{ height: h * 2 }} />
                  ))}
                </div>
                <strong>10 absent</strong>
                <strong>2 pending</strong>
              </div>
            )}
          </Link>
          <div className="floatTag">
            <Icon />
            <div>
              <b>{chips[current][0]}</b>
              <small>{chips[current][1]}</small>
            </div>
          </div>
          <div className="floatTech">
            {item.tools.slice(0, 2).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="slideNav">
        <button aria-label="Previous project" onClick={() => change(-1)}>
          <ChevronLeft />
        </button>
        <Link href={"/projects/" + item.slug} aria-live="polite">
          <small>0{current + 1} / 03 · CASE STUDY</small>
          <b>
            {item.name}
            <ArrowUpRight size={16} />
          </b>
        </Link>
        <button aria-label="Next project" onClick={() => change(1)}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
