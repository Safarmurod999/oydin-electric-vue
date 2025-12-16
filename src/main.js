import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import router from "./router/router.js";
import { createPinia } from "pinia";
import i18next from "i18next";
import I18NextVue from "i18next-vue";
import { i18n, storage } from "./utils/i18n/index.js";

const app = createApp(App);

i18n.init({
  languages: ["uz", "ru", "en", "fr"],
  currentLanguage: storage.local.get("language"),
  initialLanguage: "uz",
  backend: {
    loadPath: "/locales/{{lng}}/translation.json",
  },
  onChange: (language) => storage.local.set("language", language),
});

app.use(router);
app.use(createPinia());
app.use(I18NextVue, { i18next });
app.mount("#app");
