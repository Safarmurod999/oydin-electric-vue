<script setup>
import { useTranslation } from "i18next-vue";
import { computed, onMounted, ref, watchEffect } from "vue";
import { useRouter } from "vue-router";
import Header from "../../components/Header/Header.vue";
import langFlagUz from "../../assets/images/languages/uz.svg";
import langFlagRu from "../../assets/images/languages/ru.svg";
import langFlagEn from "../../assets/images/languages/en.svg";
import langFlagFr from "../../assets/images/languages/fr.svg";
const isOpen = ref(false);
const selected = ref(null);
const { t, i18next } = useTranslation();

const languages = computed(() => [
  { key: "uz", label: t("uz"), flag: langFlagUz },
  { key: "ru", label: t("ru"), flag: langFlagRu },
  { key: "en", label: t("en"), flag: langFlagEn },
  { key: "fr", label: t("fr"), flag: langFlagFr },
]);

const currentLang = computed(() =>
  languages.value.find((lang) => lang.key === i18next.language)
);

const handleOptionClick = (lang) => {
  i18next.changeLanguage(lang.key);
  selected.value = lang;
  isOpen.value = false;
};

const pathname = useRouter().currentRoute.value.path;

watchEffect(
  () => [pathname],
  () => {
    window.scrollTo(0, 0);
  }
);
onMounted(() => {
  window.scrollTo(0, 0);
});
</script>
<template>
  <Header
    :currentLang="currentLang"
    :handleOptionClick="handleOptionClick"
    :languages="languages"
    :isOpen="isOpen"
    @update:isOpen="(value) => (isOpen = value)"
  />
  <main className="bg-[#FAFAFA]"><slot /></main>
  <!-- <Footer /> -->
</template>
