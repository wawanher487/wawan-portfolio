import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Lightbox from "react-awesome-lightbox";
import "react-awesome-lightbox/build/style.css";

export default function Projects() {
  const { t } = useTranslation();
  const projects = t("projects.items", { returnObjects: true });
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="text-3xl font-semibold mb-8 text-center text-gray-800">
        {t("projects.title")}
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-10">
        {projects.map((p, i) => (
          <div
            key={i}
            className="border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white"
          >
            {/* Gambar Project */}
            {p.screenshot && (
              <div
                className="overflow-hidden cursor-pointer"
                onClick={() => {
                  setPhotoIndex(i);
                  setIsOpen(true);
                }}
              >
                <img
                  src={p.screenshot}
                  alt={p.name}
                  className="w-full h-56 object-cover transform transition-transform duration-300 hover:scale-105"
                />
              </div>
            )}

            {/* Konten Deskripsi */}
            <div className="p-5">
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                {p.name}
              </h3>
              <p className="text-sm text-gray-700 mb-4">{p.desc}</p>

              {/* Tautan */}
              <div className="flex flex-wrap gap-3 text-sm">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    GitHub
                  </a>
                )}
                {p.frontend && (
                  <a
                    href={p.frontend}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    Frontend
                  </a>
                )}
                {p.backend && (
                  <a
                    href={p.backend}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    Backend
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    Demo
                  </a>
                )}
                {p.swagger && (
                  <a
                    href={p.swagger}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    Swagger Docs
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox (pop-up gambar besar) */}
      {isOpen && (
        <Lightbox
          image={projects[photoIndex].screenshot}
          title={projects[photoIndex].name}
          onClose={() => setIsOpen(false)}
        />
      )}
    </section>
  );
}
