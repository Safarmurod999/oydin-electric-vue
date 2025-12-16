<script setup>
import { useTranslation } from "i18next-vue";
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import FilterDropdown from "../../components/FilterDropdown/FilterDropdown.vue";
const props = defineProps({
  openAside: Boolean,
  categories: Array,
  brands: Array,
  brand: [String, Array],
});

const emit = defineEmits(["update:openAside", "update:brand"]);
const { t } = useTranslation();

const route = useRoute();
const router = useRouter();

const category = ref(route.query.category || []);
const updateSearchParams = (newParams) => {
  router.push({ query: newParams });
};

const handleCategory = (newCategory) => {
  let updated = [...category.value];

  if (!updated.includes(newCategory)) {
    updated.push(newCategory);
  } else {
    updated = updated.filter((c) => c !== newCategory);
  }

  category.value = updated;
};

const handleBrand = (newBrand) => {
  console.log(props.brand);
  let updated = [...props.brand];

  if (!updated.includes(newBrand)) {
    updated.push(newBrand);
  } else {
    updated = updated.filter((b) => b !== newBrand);
  }

  emit("update:brand", updated);
};

watch(
  [category, () => route.query, () => props.brand],
  () => {
    const newParams = {
      ...route.query,
      category: category.value.length ? category.value : undefined,
      brand: props.brand.length ? props.brand : undefined,
    };

    updateSearchParams(newParams);
  },
  { deep: true }
);
</script>
<template>
  <aside
    :class="[
      'aside fixed top-[100px] w-full sm:w-auto md:top-[110px] left-0 grow h-[91svh] xl:static p-6 xl:p-0 overflow-y-scroll xl:overflow-y-visible',
      'drop-shadow-lg xl:drop-shadow-none rounded-lg transition duration-300 xl:translate-x-0',
      'bg-white xl:bg-transparent z-30',
      openAside ? 'translate-x-0' : '-translate-x-full',
    ]"
  >
    <button
      aria-label="open-btn"
      class="block xl:hidden mb-6 ml-auto"
      @click="emit('update:openAside', false)"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="2.12134"
          width="24"
          height="3"
          rx="1"
          transform="rotate(45 2.12134 0)"
          fill="#231F20"
        />
        <rect
          x="0.121338"
          y="17"
          width="24"
          height="3"
          rx="1"
          transform="rotate(-45 0.121338 17)"
          fill="#231F20"
        />
      </svg>
    </button>
    <FilterDropdown
      :array="categories"
      :title="t('productType')"
      :offset="4"
      :handleFunction="handleCategory"
      :type="category"
    />
    <FilterDropdown
      :array="brands"
      :title="t('company')"
      :offset="6"
      :handleFunction="handleBrand"
      :type="props.brand"
    />
  </aside>
</template>
