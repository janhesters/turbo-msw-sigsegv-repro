import i18next from "i18next";
import FsBackend from "i18next-fs-backend";
import { initReactI18next } from "react-i18next";

let initialized = false;

export async function getI18nInstance() {
  if (!initialized) {
    await i18next
      .use(initReactI18next)
      .use(FsBackend)
      .init({
        backend: { loadPath: "./app/locales/{{lng}}/{{ns}}.json" },
        fallbackLng: "en",
        supportedLngs: ["en"],
        defaultNS: "translation",
        showSupportNotice: false,
      });
    initialized = true;
  }
  return i18next;
}
