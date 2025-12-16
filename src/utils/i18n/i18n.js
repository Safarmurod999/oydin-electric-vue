import i18next from "i18next";
import HttpApi from "i18next-http-backend";

export const init = ({
  languages,
  currentLanguage,
  initialLanguage,
  backend,
  debug = false,
  onChange,
}) => {
  i18next.on("languageChanged", (language) => {
    onChange(language);
  });

  const checkedCurrentLanguage = languages.includes(currentLanguage)
    ? currentLanguage
    : initialLanguage;

  i18next
    .use(HttpApi)
    .init({
      lng: checkedCurrentLanguage,
      fallbackLng: checkedCurrentLanguage,
      debug,
      supportedLngs: languages,
      interpolation: {
        escapeValue: false,
      },
      ns: ["common"],
      defaultNS: "common",
      backend: {
        loadPath: backend?.loadPath || "/locales/{{lng}}/{{ns}}.json",
        crossDomain: true,
        allowMultiLoading: true,
      },
    })
    .then();
};
