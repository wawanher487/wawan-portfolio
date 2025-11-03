import React from "react";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="scroll-mt-24">
      <h2 className="text-2xl font-semibold mb-4">{t("about.title")}</h2>
      <p className="mb-2">{t("about.p1")}</p>
      <p>{t("about.p2")}</p>
    </section>
  );
}
