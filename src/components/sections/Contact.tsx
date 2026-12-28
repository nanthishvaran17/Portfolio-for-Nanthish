"use client";

import React, { useState, useRef } from "react";

import { Send, CheckCircle2, ShieldAlert } from "lucide-react";
import { playKeyPress, playSuccess, playAlert } from "@/utils/audio";

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    playKeyPress();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      playAlert();
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setStatus("sending");
    playKeyPress();

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/nanthishvaran17@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject || "Secure Contact Form Submission",
            message: formData.message,
          }),
        },
      );

      if (!response.ok || String((await response.json()).success) !== "true") {
        throw new Error("Failed to transmit message payload.");
      }

      setStatus("success");
      playSuccess();
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      playAlert();
      setStatus("error");
      setErrorMessage("Could not submit. Please email me directly.");
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="space-y-4 text-xs font-mono"
    >
      {/* Status Banners */}
      {status === "success" && (
        <div className="p-4 rounded bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Message submitted. Thank you!</span>
        </div>
      )}
      {status === "error" && (
        <div className="p-4 rounded bg-red-500/10 border border-red-500/20 text-red-400 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>[ERROR] {errorMessage}</span>
        </div>
      )}

      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-cyber-slate font-bold uppercase">
          Name*
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name..."
          className="w-full bg-cyber-panel border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-cyber-slate font-bold uppercase">
          Email*
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email..."
          className="w-full bg-cyber-panel border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text"
        />
      </div>

      {/* Subject */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="subject"
          className="text-cyber-slate font-bold uppercase"
        >
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Enter subject..."
          className="w-full bg-cyber-panel border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="message"
          className="text-cyber-slate font-bold uppercase"
        >
          Message*
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Write message details..."
          className="w-full bg-cyber-panel border border-cyber-cyan/15 rounded-lg px-4 py-2.5 outline-none focus:border-cyber-cyan transition-colors text-cyber-text resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-lg border border-cyber-cyan bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan hover:scale-[1.02] active:scale-98 transition-all font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <span>Sending…</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
          </>
        ) : (
          <>
            <span>Send message</span>
            <Send className="w-3.5 h-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
