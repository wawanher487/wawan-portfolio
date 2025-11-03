import React from "react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="hero" className="pt-5">
      <div className="grid gap-4">
        <h1 className="text-4xl font-bold">
          {t("hero.hi")} <span className="text-indigo-600">Wawan Hermawan</span>
        </h1>
        <p className="text-xl">{t("hero.role")}</p>
        <a
          href="#projects"
          className="inline-block px-5 py-2 border rounded hover:bg-indigo-50"
        >
          {t("hero.cta")}
        </a>
      </div>
    </section>
  );
}
