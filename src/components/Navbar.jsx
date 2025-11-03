import React from "react";
import { useTranslation } from "react-i18next";
import { FaGlobe } from "react-icons/fa";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="sticky top-0 bg-white/90 backdrop-blur z-10 border-b">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-semibold">Wawan Hermawan</div>

        <div className="flex items-center gap-6">
          <a href="#about" className="hover:underline">
            {t("nav.about")}
          </a>
          <a href="#projects" className="hover:underline">
            {t("nav.projects")}
          </a>
          <a href="#contact" className="hover:underline">
            {t("nav.contact")}
          </a>

          {/* language switch */}
          <div className="flex items-center gap-2">
            <FaGlobe className="text-gray-600" />
            <button
              onClick={() => changeLang("id")}
              className={`px-2 py-1 rounded hover:bg-gray-100 ${
                i18n.language === "id" ? "bg-gray-200 font-bold" : ""
              }`}
            >
              ID
            </button>
            <button
              onClick={() => changeLang("en")}
              className={`px-2 py-1 rounded hover:bg-gray-100 ${
                i18n.language === "en" ? "bg-gray-200 font-bold" : ""
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
