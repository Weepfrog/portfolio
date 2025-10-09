"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  // If you deploy at /portfolio on GitHub Pages, next/image will respect basePath automatically.
  // Just keep paths like "/MyImage.png" and put files in /public.

  const images = [
    { src: "/CadathonPortfolio.png", caption: "WCP Cadathon — Triple-Jointed Arm (Basketball Manipulation)" },
    { src: "/CVTSwerveIRLPortfolio.png", caption: "CVT Swerve Drive — Built Robot" },
    { src: "/CVTSwerveIsometricPortfolio.png", caption: "CVT Swerve — CAD Isometric" },
    { src: "/EndEffectorPorfolio.png", caption: "2025 FRC End Effector — CAD" },
    { src: "/FullRobotPortfolio.png", caption: "Full Competition Robot — Field-Ready" },
    { src: "/NortheasternPresentation.jpg", caption: "Assistive Robotics Presentation — Northeastern" },
    { src: "/SCARAArmCadPortfolio.png", caption: "SCARA Assistive Arm — CAD" },
    { src: "/SCARAArmElectronicsPortfolio.png", caption: "SCARA Assistive Arm — Electronics" },
    { src: "/SCARAArmIRLPortfolio.png", caption: "SCARA Assistive Arm — Built" },
    { src: "/TrashSorterCADIsometricPortfolio.png", caption: "Trash Sorter — CAD Isometric" },
    { src: "/TrashSorterIRLFrontPortfolio.jpg", caption: "Trash Sorter — Front View" },
    { src: "/TrashSorterIRLIsometricPortfolio.jpg", caption: "Trash Sorter — Isometric View" },
    { src: "/CycloidalGearboxOutside.png", caption: "Cycloidal Gearbox (V1) — Cad Outside Base" },
    { src: "/CycloidalGearboxSection.png", caption: "Cycloidal Gearbox (V1) — Cad Sectioned Veiw" },
    { src: "/CycloidalGearboxIRL1.jpg", caption: "Cycloidal Gearbox (V1) — Assembled Angle 1" },
    { src: "/CycloidalGearboxIRL2.jpg", caption: "Cycloidal Gearbox (V1) — Assembled Angle 2" },
    { src: "/CycloidalGearboxIRL3.jpg", caption: "Cycloidal Gearbox (V1) — Assembled Angle 3" }


  ];

  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openAt = (i: number) => { setPhotoIndex(i); setIsOpen(true); };
  const close = () => setIsOpen(false);
  const prev = useCallback(() => setPhotoIndex((i) => (i + images.length - 1) % images.length), [images.length]);
  const next = useCallback(() => setPhotoIndex((i) => (i + 1) % images.length), [images.length]);

  // Keyboard controls for lightbox
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, prev, next]);

  return (
    <main className="flex flex-col items-center pt-16">
      {/* Hero */}
      <section id="home" className="relative w-full h-screen flex flex-col items-center justify-center text-center text-white bg-gradient-to-b from-slate-950 via-slate-900 to-white bg-no-repeat bg-[length:100%_160%] bg-bottom">
        <motion.h1
          initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-extrabold drop-shadow-lg"
        >
          Zachary Housman
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
          className="text-xl md:text-2xl mt-6 max-w-2xl"
        >
          Robotics Leader • Engineer • Researcher • Innovator
        </motion.p>
        <div className="flex gap-6 mt-10">
          <a href="https://github.com/Weepfrog" aria-label="GitHub" target="_blank" rel="noreferrer" className="bg-white/20 p-3 rounded-full hover:scale-110 transition">
            <Github className="w-7 h-7" />
          </a>
          <a href="https://www.linkedin.com/in/zachary-housman" aria-label="LinkedIn" target="_blank" rel="noreferrer" className="bg-white/20 p-3 rounded-full hover:scale-110 transition">
            <Linkedin className="w-7 h-7" />
          </a>
          <a href="mailto:housmanzach@gmail.com" aria-label="Email" className="bg-white/20 p-3 rounded-full hover:scale-110 transition">
            <Mail className="w-7 h-7" />
          </a>
        </div>
        {/* Gradient is stretched and bottom-aligned to soften the seam */}
      </section>

      {/* Quick Stats */}
      <section id="stats" className="max-w-5xl py-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          ["🤖", "3+", "Years in Robotics"],
          ["🛠️", "10+", "major CAD Projects"],
          ["🧪", "2", "STEM Internships"],
          ["⏳", "2500+", "Hours Of 3D printing"],
        ].map(([icon, stat, label], i) => (
          <div key={i} className="bg-white rounded-2xl shadow-md p-6 transition-transform hover:scale-105">
            <div className="text-3xl">{icon}</div>
            <h3 className="text-2xl font-bold">{stat}</h3>
            <p className="text-gray-600">{label}</p>
          </div>
        ))}
      </section>

      {/* About Me (cards) */}
      <section className="max-w-5xl px-6 mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Robotics Leader",
              text:
                "Co-CTO & Programming Lead of FRC 2877 (LigerBots). Programmed every robot 4 years running, created advanced autonomous, and helped win our division at the FIRST World Championship (Einstein Field).",
            },
            {
              title: "Engineering Builder",
              text:
                "From CVT swerve drives to an automatic trash sorter, I design systems end-to-end: CAD → prototyping → controls → final product.",
            },
            {
              title: "Research & Impact",
              text:
                "Brown Morrow Lab: RNA-seq analysis of SLC9A6 (autism). Northeastern Enabling Engineering: assistive SCARA arm for users with motor impairments.",
            },
            {
              title: "Mentor & Musician",
              text:
                "STEM camp counselor (robotics/coding) and NCE theater Assistant Music Director — teaching, leading, and creating with students. Participating in many bands colaborating with other musicians",
            },
          ].map((c, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md transition-transform hover:scale-105">
              <h3 className="text-xl font-bold mb-2">{c.title}</h3>
              <p className="text-gray-700">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="max-w-5xl px-6 mb-20" style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 1000px' }}>
        <h2 className="text-3xl font-bold mb-8 text-center">Experience</h2>
        <div className="relative border-l-4 border-indigo-500">
          {[
            { year: "2025", title: "Research Intern — Brown University, Morrow Lab", desc: "RNA-seq pipelines & visualizations for autism-related gene SLC9A6." },
            { year: "2024", title: "Engineering Intern — Northeastern University (Enabling Engineering)", desc: "Assistive SCARA arm — CAD, electronics, and controls with a multidisciplinary team." },
            { year: "2021–Present", title: "LigerBots Co-CTO & Programming Lead", desc: "Programming, CAD, drive team, training resources; Einstein Field competitor." },
            { year: "2021–Present", title: "STEM & Theater Camp Counselor — NCE", desc: "Robotics/coding instruction; Assistant Music Director for theater camp." },
          ].map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="mb-10 ml-6"
            >
              <div className="absolute -left-3.5 w-7 h-7 bg-indigo-500 rounded-full border-4 border-white" />
              <h3 className="font-bold text-lg">{job.year}</h3>
              <h4 className="text-indigo-600 font-semibold">{job.title}</h4>
              <p className="text-gray-700">{job.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-5xl px-6 mb-20" style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 1000px' }}>
        <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            ["Automatic Trash Sorter", "Raspberry Pi + ML vision with servo sorting; open-sourced for sustainability education."],
            ["CVT Swerve Module", "Continuously variable transmission integrated into a swerve drive for efficiency & control."],
            ["WCP Cadathon", "Triple-jointed arm for basketball manipulation; optimized reach, control, and cycle time."],
            ["2025 End Effector", "Competition manipulator CAD — precision, speed, and robustness under match stress."],
            ["Autonomous Path Systems", "Multi-path autonomous routines with sensor fusion and motion planning."],
            ["Team Training Tools", "Reusable CAD/Java templates and debugging workflows used annually by LigerBots."],
            ["Cycloidal Gearbox", "Fully modeled and assembled; used for demonstrations and engeneering practice"],
          ].map(([title, desc], i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md transition-transform hover:scale-105">
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-gray-700">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery (large images, 2-column grid) */}
      <section id="gallery" className="max-w-6xl px-6 mb-20 text-center" style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 1000px' }}>
        <h2 className="text-3xl font-bold mb-8">Gallery</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className="cursor-pointer"
              onClick={() => openAt(i)}
            >
              <Image
                src={img.src}
                alt={img.caption}
                width={1200}
                height={800}
                className="rounded-xl shadow w-full h-auto object-contain bg-gray-100"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <p className="text-sm text-gray-600 mt-2">{img.caption}</p>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {isOpen && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
            <button
              aria-label="Close"
              onClick={close}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white"
            >
              ✕
            </button>

            <button
              aria-label="Previous"
              onClick={prev}
              className="absolute left-4 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white"
            >
              ‹
            </button>

            <div className="relative w-[92vw] h-[82vh]">
              <Image
                src={images[photoIndex].src}
                alt={images[photoIndex].caption}
                fill
                className="object-contain"
                sizes="92vw"
                priority
              />
            </div>

            <button
              aria-label="Next"
              onClick={next}
              className="absolute right-4 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white"
            >
              ›
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm md:text-base bg-black/60 px-3 py-1 rounded">
              {images[photoIndex].caption}
            </div>
          </div>
        )}
      </section>


      {/* Contact */}
      <section id="contact" className="max-w-3xl mb-20 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-gray-700">
          📧 housmanzach@gmail.com • 💻 GitHub: Weepfrog • 🔗 LinkedIn: Zachary Housman
        </p>
      </section>
    </main>
  );
}
