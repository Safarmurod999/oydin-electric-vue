<script setup>
import { useTranslation } from "i18next-vue";
import ProductCard from "./ProductCard.vue";

const props = defineProps({
  loading: {
    type: Boolean,
    required: true,
  },
  cartLoading: {
    type: Boolean,
    required: true,
  },
  filterArray: {
    type: Array,
    required: true,
  },
  count: {
    type: Number,
    required: true,
  },
  openAside: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(["update:openAside"]);

const { t } = useTranslation();
</script>

<template>
  <div class="grow w-full">
    <div
      class="flex items-center justify-center w-full gap-2.5 border-2 border-card-bg rounded-lg py-2 xl:hidden mb-8 text-[20px]"
      @click="() => emit('update:openAside', !openAside)"
    >
      <svg
        width="13"
        height="14"
        viewBox="0 0 13 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.99998 7V12.91C8.02998 13.135 7.95498 13.375 7.78248 13.5325C7.71309 13.602 7.63067 13.6572 7.53994 13.6948C7.44921 13.7325 7.35195 13.7518 7.25373 13.7518C7.1555 13.7518 7.05824 13.7325 6.96751 13.6948C6.87678 13.6572 6.79436 13.602 6.72498 13.5325L5.21748 12.025C5.13572 11.945 5.07356 11.8472 5.03583 11.7392C4.9981 11.6312 4.98583 11.516 4.99998 11.4025V7H4.97748L0.657476 1.465C0.535682 1.30865 0.480727 1.11044 0.504617 0.913697C0.528508 0.716951 0.629302 0.53766 0.784976 0.415C0.927476 0.31 1.08498 0.25 1.24998 0.25H11.75C11.915 0.25 12.0725 0.31 12.215 0.415C12.3707 0.53766 12.4714 0.716951 12.4953 0.913697C12.5192 1.11044 12.4643 1.30865 12.3425 1.465L8.02248 7H7.99998Z"
          fill="#231F20"
        />
      </svg>
      <p>{{ t("filters") }}</p>
    </div>

    <div
      v-if="!loading && count == 0"
      class="text-center w-full text-[30px] min-h-[710px] flex items-center justify-center"
    >
      {{ t("noData") }}
    </div>

    <div
      class="relative grid grid-cols-2 2xl:grid-cols-3 gap-2.5 md:gap-8 grow mb-12 sm:min-h-[665px]"
    >
      <div v-if="loading || cartLoading">Loading...</div>
      <div v-else-if="!filterArray.length">{{ t("noData") }}</div>
      <ProductCard v-else v-for="el in filterArray" :key="el?.id" :el="el" />
    </div>
  </div>
</template>
