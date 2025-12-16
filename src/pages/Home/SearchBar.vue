<script setup>
import { ref, watch } from "vue";
import { useTranslation } from "i18next-vue";
import { useRoute, useRouter } from "vue-router";
import { cartStore } from "../../store/cart";
import { debounce } from "lodash";

const { t, i18next } = useTranslation();

const store = cartStore();

const route = useRoute();
const router = useRouter();
const openSelect = ref(false);

const value = ref(t("lastProduct"));

const handleFilter = (filter, name) => {
  store.setFilter(filter);
  value.value = name;
  openSelect.value = false;
};

const handleSearch = debounce((search) => {
  let newParams = new URLSearchParams(route.query);
  if (search.length > 0) {
    newParams.set("search", search);
  } else {
    newParams.delete("search");
  }
  router.replace({ query: Object.fromEntries(newParams) });
}, 1000);

watch(
  () => i18next.language,
  () => {
    value.value = t("lastProduct");
  },
  { deep: true }
);
</script>
<template>
  <div class="flex flex-col md:flex-row items-center justify-between gap-4">
    <!-- Search Input -->
    <div
      class="flex items-center justify-center relative w-full md:w-[400px] lg:w-[600px] xl:w-[700px] 3xl:w-[995px]"
    >
      <input
        type="text"
        :placeholder="t('searchProduct')"
        class="w-full px-5 py-4 rounded-lg border-2 text-dark-gray border-blue"
        @change="(e) => handleSearch(e.target.value)"
        :defaultValue="route.query.search || ''"
        required
      />
      <div
        class="absolute top-[50%] -translate-y-[50%] right-0 bg-blue w-[72px] h-full flex items-center justify-center rounded-e-lg cursor-pointer"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17.3613 17.584L20.7863 21.0002M11.6324 3C16.2814 3 20.0499 6.76847 20.0499 11.4175C20.0499 16.0666 16.2814 19.836 11.6324 19.836C6.98331 19.836 3.21484 16.0666 3.21484 11.4175C3.21484 6.76847 6.98331 3 11.6324 3Z"
            stroke="#F8F9FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>

    <!-- Filter and Layout -->
    <div
      class="w-full md:w-auto flex justify-between md:justify-center items-center gap-3"
    >
      <!-- Filter -->
      <div
        class="grow md:w-[170px] xl:w-[264px] relative inline-block text-left"
      >
        <div>
          <button
            aria-label="select-btn"
            class="inline-flex w-full justify-between
                            gap-x-1.5 rounded-lg bg-white ps-2.5 lg:ps-5 pe-2.5 lg:pe-3.5 
                            py-4 font-semibold text-gray-900 shadow-sm border
                            border-[#DFE1E7] ring-inset ring-gray-300 hover:bg-gray-50"
            id="menu-button"
            @click="() => (openSelect = !openSelect)"
          >
            {{ value }}
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.05726 13.8583C9.00892 13.8113 8.80226 13.6335 8.63226 13.4679C7.56309 12.4969 5.81309 9.96404 5.27892 8.63833C5.19309 8.437 5.01142 7.92799 4.99976 7.65603C4.99976 7.39544 5.05976 7.14702 5.18142 6.90997C5.35142 6.61447 5.61892 6.37741 5.93476 6.24752C6.15392 6.16391 6.80976 6.03401 6.82142 6.03401C7.53892 5.90412 8.70476 5.83268 9.99309 5.83268C11.2206 5.83268 12.3389 5.90412 13.0673 6.01047C13.0789 6.02265 13.8939 6.15254 14.1731 6.29461C14.6831 6.5552 14.9998 7.06421 14.9998 7.60894V7.65603C14.9873 8.0108 14.6706 8.75686 14.6589 8.75686C14.1239 10.0111 12.4598 12.4855 11.3539 13.48C11.3539 13.48 11.0698 13.7601 10.8923 13.8819C10.6373 14.0718 10.3214 14.166 10.0056 14.166C9.65309 14.166 9.32476 14.0597 9.05726 13.8583Z"
                fill="#A5A5A5"
              />
            </svg>
          </button>
        </div>
        <!-- Filter Btn -->
        <div
          :class="`absolute right-0 z-20 mt-2 w-full origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none ${
            openSelect ? 'block' : 'hidden'
          }`"
          aria-orientation="vertical"
        >
          <div class="py-1">
            <div
              class="block px-4 py-2 text-dark-gray hover:bg-[#F3F4F6] cursor-pointer"
              @click="() => handleFilter('latest', `So'nggi Tovarlar`)"
              id="menu-item-0"
            >
              {{ t("lastProduct") }}
            </div>
            <div
              class="block px-4 py-2 text-dark-gray hover:bg-[#F3F4F6] cursor-pointer"
              @click="
                () => handleFilter('ascending', `Harflar: O'sish tartibida`)
              "
              id="menu-item-1"
            >
              {{ t("simpleUpSort") }}
            </div>
            <div
              class="block px-4 py-2 text-dark-gray hover:bg-[#F3F4F6] cursor-pointer"
              @click="
                () => handleFilter('descending', `Harflar: Kamayish tartibida`)
              "
              id="menu-item-2"
            >
              {{ t("simpleLoSort") }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
