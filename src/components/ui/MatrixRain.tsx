"use client";

import React, { useEffect, useRef } from "react";
import { playAlert } from "@/utils/audio";

interface MatrixRainProps {
  isActive: boolean;
  onClose: () => void;
}

export default function MatrixRain({ isActive, onClose }: MatrixRainProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isActive) return;

    dialog.current?.showModal();
    playAlert();

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const drops: number[] = [];
    const fontSize = 16;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops.length = 0;
      for (let i = 0; i < Math.ceil(canvas.width / fontSize); i++)
        drops.push((Math.random() * canvas.height) / fontSize);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Characters list (katakana, binary, cyber symbols)
    const chars =
      "01ABCDEFGHIJKLMNOPQRSTUVWXYZｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ*#$@&%+-=<>{}[]/\\";
    const charArr = chars.split("");

    const draw = () => {
      // Semi-transparent black background to create trail effect
      ctx.fillStyle = "rgba(8, 11, 20, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const char = charArr[Math.floor(Math.random() * charArr.length)];

        // Alternate colors: cyan accent, green default, white head
        if (Math.random() > 0.98) {
          ctx.fillStyle = "#ffffff"; // White head of the stream
        } else if (Math.random() > 0.85) {
          ctx.fillStyle = "#3b82f6"; // Muted blue
        } else {
          ctx.fillStyle = "#22d3ee"; // Cyber cyan
        }

        // Draw character
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(char, x, y);

        // Reset drop to top once it goes past screen boundary
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Increment drop position
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      dialog.current?.close();
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive, onClose]);

  if (!isActive) return null;

  return (
    <dialog
      ref={dialog}
      className="rainView"
      aria-label="Matrix rain animation"
      onCancel={onClose}
      onClick={onClose}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
      <button>Close animation ×</button>
    </dialog>
  );
}
