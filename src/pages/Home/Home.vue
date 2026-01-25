<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTranslation } from "i18next-vue";
import Container from "../../components/Container/Container.vue";
import Aside from "./Aside.vue";
import SearchBar from "./SearchBar.vue";
import ProductWrapper from "./ProductWrapper.vue";
import { useFetchMultipleAPIs } from "../../composables/useFetchMultiple";
import { cartStore } from "../../store/cart";
import { filterHandler } from "../../utils/filter";
import Bookmarks from "../../components/Bookmarks/Bookmarks.vue";
import Pagination from "../../components/Pagination/Pagination.vue";
import ShoppingCart from "../../components/ShoppingCart/ShoppingCart.vue";

const route = useRoute();
const router = useRouter();

const queryString = computed(() => route.fullPath.split("?")[1] || "");

const { t } = useTranslation();
const openAside = ref(false);

const limit = ref(9);
const offset = ref(0);
const page = ref(0);
const handlePageChange = (newOffset) => {
  offset.value = newOffset;
};

const urls = ["/product-list", "/categories", "/brands", "/characteristics"];

const { data, loading, error } = useFetchMultipleAPIs(urls);

const store = cartStore();

watch(
  [limit, offset, queryString],
  async () => {
    await store.fetchData(
      `/product-list${
        queryString.value.length ? "/?" + queryString.value : "/?"
      }${queryString.value.length ? `&` : ``}limit=${limit.value}&offset=${
        offset.value
      }`
    );
  },
  { immediate: true }
);

const brand = ref(route.query.brand || []);
const brandId = computed(() => {
  if (brand.value.length) {
    return typeof brand.value === "string"
      ? [Number(brand.value)]
      : brand.value.map((b) => Number(b));
  }
  return [];
});

const handleBrand = (newBrand) => {
  if (typeof newBrand === "string") {
    brand.value = [newBrand];
    router.push({ query: { brand: brand.value } });
  } else {
    brand.value = [];
    router.push({ query: { brand: undefined } });
  }
};

const products = computed(() => {
  if (!store.data || !data.value) return [];
  return store.data.map((el) => {
    const characteristics = data.value[3].filter(
      (item) => item.product == el.id
    );
    const brand_image = data.value[2].find(
      (item) => item.id == el.brand
    )?.brand_image;
    return {
      ...el,
      characteristics,
      brand_image,
    };
  });
});

const filterArray = computed(() => filterHandler(products.value, store.filter));
</script>
<template>
  <section
    v-if="!loading && !store.loading"
    id="#"
    class="pt-[120px] sm:pt-[150px] md:pt-[170px] lg:pt-[194px]"
  >
    <Container>
      <ul class="flex items-center justify-start gap-[5px] mb-5">
        <li
          class="uppercase font-inter text-dark-gray transition duration-300 hover:text-blue cursor-pointer text-sm"
        >
          <a aria-label="breadcrumb" href="/">{{ t("homePage") }} /</a>
        </li>
        <li
          class="uppercase font-inter text-dark-gray transition duration-300 hover:text-blue cursor-pointer text-sm"
        >
          <a aria-label="breadcrumb" href="/catalog">{{ t("catalog") }}</a>
        </li>
      </ul>
      <!-- Title -->
      <div
        class="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-[30px] md:mb-[45px] lg:mb-[60px]"
      >
        {{ t("productCatalog") }}
      </div>
      <div class="w-full bg-dark-gray h-px opacity-30 mb-5 md:mb-10"></div>
      <!-- BrandList -->
      <ul
        class="flex flex-row flex-wrap gap-4 xs:gap-[15px] mb-[30px] md:mb-[45px] lg:mb-[60px]"
      >
        <li
          @click="() => handleBrand([])"
          class="relative group w-brand-width xs:w-col-3 md:w-[220px] h-[72px] flex items-center justify-start gap-2.5 md:gap-[15px] -mb-[30px] xxs:-mb-2.5 md:mb-0 px-3 pe-5 cursor-pointer"
        >
          <div
            class="min-w-[30px] h-[30px] md:min-w-12 md:h-12 flex items-center justify-center bg-white rounded-md z-10"
          >
            <img
              src="../../assets/icons/brands/all.svg"
              alt="all"
              class="w-7 h-7 object-contain z-10"
            />
          </div>
          <div
            :class="`text-[9px] sm:text-sm font-bold text-black z-10 uppercase group-hover:text-white ${
              brand.length ? 'text-black' : 'text-white'
            }`"
          >
            {{ t("all") }}
          </div>
          <svg
            class="absolute z-0 top-0 left-0 w-full"
            width="220"
            height="72"
            viewBox="0 0 220 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 12C0 5.37258 5.37258 0 12 0H189.54C192.528 0 195.408 1.11466 197.618 3.12596L216.078 19.9297C218.576 22.2038 220 25.4256 220 28.8038V60C220 66.6274 214.627 72 208 72H12C5.37258 72 0 66.6274 0 60V12Z"
              :class="`transition duration-300 group-hover:fill-blue ${
                !brand.length ? 'fill-blue' : 'none'
              }`"
              fill="#F1F1F1"
            />
            <path
              d="M0.5 12C0.5 5.64873 5.64873 0.5 12 0.5H189.54C192.403 0.5 195.164 1.56822 197.281 3.49571L215.741 20.2995C218.135 22.4788 219.5 25.5663 219.5 28.8038V60C219.5 66.3513 214.351 71.5 208 71.5H12C5.64873 71.5 0.5 66.3513 0.5 60V12Z"
              :class="`transition duration-300 group-hover:fill-blue ${
                !brand.length ? 'fill-blue' : 'none'
              }`"
              stroke="#66708D"
              strokeOpacity="0.2"
            />
          </svg>
        </li>
        <li
          v-for="item in data[2]"
          :key="item.id"
          @click="() => handleBrand(`${item.id}`)"
          class="relative group w-brand-width xs:w-col-3 md:w-[220px] h-[72px] flex items-center justify-start gap-2.5 md:gap-[15px] -mb-[30px] xxs:-mb-2.5 md:mb-0 px-4 pe-5 cursor-pointer"
        >
          <div
            class="min-w-[30px] h-[30px] md:min-w-12 md:h-12 flex items-center justify-center bg-white rounded-md z-10"
          >
            <img
              :src="item.brand_image"
              :alt="item.name"
              class="w-7 h-7 object-contain z-10"
            />
          </div>
          <div
            :class="`text-[9px] sm:text-sm font-bold text-black z-10 uppercase group-hover:text-white ${
              brandId.find((el) => el == item.id) ? 'text-white' : 'text-black'
            }`"
          >
            {{ item.name }}
          </div>
          <svg
            class="absolute z-0 top-0 left-0 w-full"
            width="220"
            height="72"
            viewBox="0 0 220 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 12C0 5.37258 5.37258 0 12 0H189.54C192.528 0 195.408 1.11466 197.618 3.12596L216.078 19.9297C218.576 22.2038 220 25.4256 220 28.8038V60C220 66.6274 214.627 72 208 72H12C5.37258 72 0 66.6274 0 60V12Z"
              :class="`transition duration-300 group-hover:fill-blue ${
                brandId.find((el) => el == item.id) ? 'fill-blue' : 'none'
              }`"
              fill="#F1F1F1"
            />
            <path
              d="M0.5 12C0.5 5.64873 5.64873 0.5 12 0.5H189.54C192.403 0.5 195.164 1.56822 197.281 3.49571L215.741 20.2995C218.135 22.4788 219.5 25.5663 219.5 28.8038V60C219.5 66.3513 214.351 71.5 208 71.5H12C5.64873 71.5 0.5 66.3513 0.5 60V12Z"
              :class="`transition duration-300 group-hover:fill-blue ${
                brandId.find((el) => el == item.id) ? 'fill-blue' : 'none'
              }`"
              stroke="#66708D"
              strokeOpacity="0.2"
            />
          </svg>
        </li>
      </ul>
      <SearchBar />
      <div
        class="flex items-start justify-between gap-8 mt-[30px] md:mt-[45px] lg:mt-[70px]"
      >
        <Aside
          :openAside="openAside"
          :categories="data[1]"
          :brands="data[2]"
          :brand="brand"
          @update:openAside="openAside = $event"
          @update:brand="brand = $event"
        />
        <div class="grow w-full">
          <ProductWrapper
            :loading="loading"
            :cart-loading="store.loading"
            :filter-array="filterArray"
            :count="store.count"
            :open-aside="openAside"
            @update:openAside="(value) => (openAside = value)"
          />
          <div className="mt-6">
            <Pagination
              v-if="store.count > 0"
              v-model="page"
              :totalItems="store.count"
              :itemsPerPage="limit"
              @page-change="handlePageChange"
              @update:offset="(value) => (offset = value)"
            />
          </div>
        </div>
      </div>
    </Container>
    <Bookmarks />
    <ShoppingCart/>
  </section>
</template>
