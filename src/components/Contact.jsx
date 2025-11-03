import React from "react";
import { useTranslation } from "react-i18next";
import { Mail, Linkedin, MessageCircle } from "lucide-react"; // ikon elegan dari lucide-react

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section
      id="contact"
      className="py-16 bg-gray-50 text-gray-800 flex flex-col items-center"
    >
      <h2 className="text-3xl font-semibold mb-6">{t("contact.title")}</h2>
      <p className="text-lg mb-8 text-center max-w-md">{t("contact.cta")}</p>

      <div className="space-y-4 text-center">
        {/* Email */}
        <div className="flex items-center justify-center gap-3">
          <Mail className="w-5 h-5 text-indigo-600" />
          <a
            href={`mailto:${t("contact.email")}`}
            className="text-indigo-600 hover:underline"
          >
            {t("contact.email")}
          </a>
        </div>

        {/* LinkedIn */}
        <div className="flex items-center justify-center gap-3">
          <Linkedin className="w-5 h-5 text-indigo-600" />
          <a
            href={t("contact.linkedin")}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 hover:underline"
          >
            LinkedIn
          </a>
        </div>

        {/* WhatsApp */}
        <div className="flex items-center justify-center gap-3">
          <MessageCircle className="w-5 h-5 text-indigo-600" />
          <a
            href={`https://wa.me/${t("contact.whatsapp").replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 hover:underline"
          >
            {t("contact.whatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
