<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useTranslation } from "i18next-vue";

const props = defineProps({
  itemsPerPage: {
    type: Number,
    required: true,
  },
  totalItems: {
    type: Number,
    required: true,
  },
  modelValue: {
    type: Number,
    default: 0,
  },
});

const emit = defineEmits(["update:modelValue", "page-change"]);

const route = useRoute();
const { t } = useTranslation();

const currentPage = ref(props.modelValue);

watch(
  () => props.modelValue,
  (v) => (currentPage.value = v)
);

const pageCount = computed(() =>
  Math.ceil(props.totalItems / props.itemsPerPage)
);

const paginationWrapper = computed(() =>
  route.path === "/news" ? "justify-center" : "justify-end"
);

const changePage = (page) => {
  if (page < 0 || page >= pageCount.value) return;

  currentPage.value = page;
  emit("update:modelValue", page);

  const newOffset = (page * props.itemsPerPage) % props.totalItems;

  emit("page-change", newOffset);
};

const pages = computed(() => {
  const result = [];
  const total = pageCount.value;
  const current = currentPage.value;

  if (total <= 5) {
    for (let i = 0; i < total; i++) result.push(i);
  } else {
    if (current <= 2) {
      result.push(0, 1, 2, "...", total - 1);
    } else if (current >= total - 3) {
      result.push(0, "...", total - 3, total - 2, total - 1);
    } else {
      result.push(
        0,
        "...",
        current - 1,
        current,
        current + 1,
        "...",
        total - 1
      );
    }
  }

  return result;
});
</script>

<template>
  <div class="flex w-full mt-6 mb-6" :class="paginationWrapper">
    <ul class="flex items-center gap-2 select-none">
      <!-- Prev -->
      <li
        class="px-6 py-4 rounded-lg text-lg font-semibold cursor-pointer transition bg-gray-200 hover:bg-blue text-black hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
        :class="{ 'opacity-50 pointer-events-none': currentPage === 0 }"
        @click="changePage(currentPage - 1)"
      >
        {{ t("prev") }}
      </li>

      <!-- Pages -->
      <li
        v-for="page in pages"
        :key="page"
        class="px-6.5 py-4 rounded-lg text-lg font-semibold cursor-pointer transition"
        :class="[
          page === currentPage
            ? 'bg-blue-700 hover:bg-yellow text-white hover:text-black'
            : 'bg-gray-200 hover:bg-blue text-black hover:text-white',
          page === '...' ? 'pointer-events-none opacity-50' : '',
        ]"
        @click="page !== '...' && changePage(page)"
      >
        {{ page === "..." ? "..." : page + 1 }}
      </li>

      <!-- Next -->
      <li
        class="px-6 py-4 rounded-lg bg-gray-200 hover:bg-blue text-black hover:text-white text-lg font-semibold"
        :class="{
          'opacity-50 pointer-events-none': currentPage === pageCount - 1,
        }"
        @click="changePage(currentPage + 1)"
      >
        {{ t("next") }}
      </li>
    </ul>
  </div>
</template>
