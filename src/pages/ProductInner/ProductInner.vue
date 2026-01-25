<script setup>
import { Navigation } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/vue";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Bookmarks from "../../components/Bookmarks/Bookmarks.vue";
import Container from "../../components/Container/Container.vue";
import { computed, ref } from "vue";
import { useTranslation } from "i18next-vue";
import { cartStore } from "../../store/cart";
import { useFetchMultipleAPIs } from "../../composables/useFetchMultiple";
import { useRoute } from "vue-router";
import ProductCard from "./ProductCard.vue";
const thumbsSwiper = ref(null);
const setThumbsSwiper = (swiper) => {
  thumbsSwiper.value = swiper;
};
const { t } = useTranslation();

const store = cartStore();

const route = useRoute();
const id = route.params.id;
const urls = [
  `/product-detail/${id}`,
  "/product-list/?limit=4",
  "/categories",
  "/brands",
  "/characteristics",
];
const { data, loading, error } = useFetchMultipleAPIs(urls);

const product = computed(() => data.value);

const brand = computed(
  () => product.value[3].find((el) => el.id == product.value[0].brand)?.name
);

const products = computed(() =>
  product.value[1]?.results.map((el) => {
    let characteristics = product.value[4].filter(
      (item) => item.product == el.id
    );
    let brand_image = product.value[3].find(
      (item) => item.id == el.brand
    )?.brand_image;
    return {
      ...el,
      characteristics: characteristics,
      brand_image: brand_image,
    };
  })
);
</script>
<template>
  <section
    v-if="!loading && product"
    id="#"
    class="pt-[120px] sm:pt-[150px] md:pt-[170px] lg:pt-[194px]"
  >
    <Container>
      <ul class="flex flex-wrap items-center justify-start gap-[5px] mb-10">
        <li
          class="uppercase font-inter text-dark-gray transition duration-300 hover:text-blue cursor-pointer text-md"
        >
          <a aria-label="breadcroumb" href="/" class="whitespace-nowrap"
            >{{ t("homePage") }} /</a
          >
        </li>
        <li
          class="uppercase font-inter text-dark-gray transition duration-300 hover:text-blue cursor-pointer text-md"
        >
          <a aria-label="breadcroumb" href="/" class="whitespace-nowrap"
            >{{ t("catalog") }} /</a
          >
        </li>
        <li
          class="uppercase font-inter text-dark-gray transition duration-300 hover:text-blue cursor-pointer text-md"
        >
          <a
            aria-label="breadcroumb"
            :href="`/catalog/${id}`"
            class="whitespace-nowrap"
            >{{ product[0].name }}</a
          >
        </li>
      </ul>
      <!-- {/* PAGE TOP */} -->
      <div class="w-[270px] flex items-stretch justify-center h-16 mb-16">
        <svg
          width="17"
          height="64"
          viewBox="0 0 17 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 7.99999C0 3.58171 3.58172 0 8 0L18.5 0L18.5 64H15.3683C12.6972 64 10.2024 62.6669 8.71779 60.4465L1.34951 49.4258C0.469653 48.1099 0 46.5624 0 44.9794L0 7.99999Z"
            fill="#FAFAFA"
          />
          <path
            d="M8 0.5L18 0.5L18 63.5H15.3683C12.8642 63.5 10.5252 62.2503 9.13344 60.1686L1.76517 49.1479C0.940299 47.9142 0.5 46.4635 0.5 44.9794L0.5 7.99999C0.5 3.85785 3.85786 0.5 8 0.5Z"
            stroke="#66708D"
            strokeOpacity="0.3"
          />
        </svg>
        <a
          aria-label="back-link"
          href="/"
          class="flex items-center justify-center gap-2.5 border-y-[1.5px] border-y-light-gray -mx-1 w-[234px]"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.60425 13.2969L20.8542 13.2969"
              stroke="#01040E"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.1582 19.8236L4.60404 13.2976L11.1582 6.77051"
              stroke="#01040E"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span class="font-bold uppercase text-black text-[18px]">{{
            t("goBack")
          }}</span>
        </a>
        <svg
          width="17"
          height="64"
          viewBox="0 0 17 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 56C17 60.4183 13.4183 64 9 64H-1L-1 0H1.11542C3.71097 0 6.1452 1.25922 7.64489 3.37766L15.5295 14.5153C16.4862 15.8668 17 17.4818 17 19.1377L17 56Z"
            fill="#FAFAFA"
          />
          <path
            d="M9 63.5H-0.500002L-0.500002 0.5H1.11542C3.54875 0.5 5.83084 1.68052 7.2368 3.66656L15.1214 14.8042C16.0183 16.0712 16.5 17.5853 16.5 19.1377L16.5 56C16.5 60.1421 13.1421 63.5 9 63.5Z"
            stroke="#66708D"
            strokeOpacity="0.3"
          />
        </svg>
      </div>
      <!-- {/* PAGE CONTENT */} -->
      <div
        class="flex flex-col inner:flex-row gap-8 pb-10 md:pb-20 xl:pb-30 2xl:pb-40 3xl:pb-50"
      >
        <!-- Product Images -->
        <div class="w-full xl:w-[654px]">
          <template v-if="product[0]?.product_shots.length">
            <Swiper
              :style="{
                '--swiper-navigation-color': '#fff',
                '--swiper-pagination-color': '#fff',
              }"
              :space-between="15"
              :navigation="true"
              :thumbs="{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }"
              :modules="[FreeMode, Thumbs, EffectFade]"
              :autoplay="{
                delay: 3500,
                disableOnInteraction: false,
              }"
              effect="fade"
              class="mySwiper2 mb-[15px] rounded-[20px] sm:rounded-[48px] w-full h-[300px] mini:h-[350px] sm:h-[654px]"
            >
              <SwiperSlide
                v-for="product in product[0]?.product_shots"
                :key="el.id"
              >
                <div
                  class="w-full flex items-center p-6 justify-center bg-[#EBEBEB] rounded-[20px] sm:rounded-[48px] h-full"
                >
                  <img
                    class="w-full max-w-[250px] mini:max-w-[300px] sm:max-w-[405px]"
                    :src="el.image"
                  />
                </div>
              </SwiperSlide>
            </Swiper>
            <Swiper
              @swiper="setThumbsSwiper"
              :space-between="15"
              :slides-per-view="auto"
              :free-mode="true"
              :watch-slides-progress="true"
              :modules="[FreeMode, Navigation, Thumbs]"
              class="mySwiper"
            >
              <SwiperSlide
                v-for="el in product[0]?.product_shots"
                :key="el.id"
                class="size-[100px] sm:size-[152px] rounded-[10px] sm:rounded-4xl"
              >
                <div
                  class="rounded-[10px] sm:rounded-8 flex items-center justify-center bg-[#EBEBEB] h-[100px] sm:h-[152px]"
                >
                  <img
                    class="w-full max-w-[66px] sm:max-w-24"
                    :src="el.image"
                  />
                </div>
              </SwiperSlide>
            </Swiper>
          </template>
          <div
            v-else
            class="w-full flex items-center p-6 justify-center bg-[#EBEBEB] rounded-[20px] sm:rounded-[48px] h-full"
          >
            <img
              class="w-full max-w-[250px] mini:max-w-[300px] sm:max-w-[405px]"
              :src="product[0]?.image"
            />
          </div>
        </div>
        <!-- Product Details -->
        <div class="w-full xl:w-[500px] 3xl:w-[620px]">
          <div
            class="font-inter text-dark-gray text-[18px] uppercase mb-2.5 first-letter:uppercase"
          >
            {{ brand }}
          </div>
          <div
            class="font-dacia font-bold text-[30px] sm:text-[42px] text-black mb-10 first-letter:uppercase"
          >
            {{ product[0].name }}
          </div>
          <div class="flex items-stretch justify-start gap-4 mb-10">
            <button
              class="uppercase bg-blue rounded-xl px-8 text-white font-medium font-inter text-[18px]"
              @click="
                () => {
                  store.addItem(product.value[0]);
                  store.setIsModalOpen(true);
                }
              "
            >
              {{ t("buying") }}
            </button>
            <button
              class="flex items-center justify-center border border-light-gray rounded-xl size-[54px]"
              :class="
                store.bookmarks.find((item) => item.id == product[0].id)
                  ? 'bg-yellow border-yellow'
                  : 'bg-white'
              "
              @click="store.addBookmark(product[0])"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.8459 9.81774C19.8367 7.47694 18.6087 5.27558 16.1874 4.4956C14.5249 3.95909 12.7139 4.25745 11.3075 6.27666C9.90111 4.25745 8.0901 3.95909 6.42756 4.4956C4.0061 5.27567 2.77801 7.47744 2.76912 9.81854C2.74673 14.4742 7.46439 18.0369 11.3063 19.7397L11.3075 19.7392L11.3087 19.7397C15.1508 18.0369 19.8689 14.4739 19.8459 9.81774Z"
                  :stroke="`${
                    store.bookmarks.find((item) => item.id == product[0].id)
                      ? 'white'
                      : '#01040E'
                  }`"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
          <div class="w-full bg-light-gray h-px mb-10"></div>
          <div class="font-inter text-dark-gray text-[18px] mb-5 uppercase">
            MAHSULOT HAQIDA:
          </div>
          <div
            class="w-full bg-[#EBEBEB] p-5 sm:p-10 rounded-2xl border border-[#D0D2D8]"
          >
            <p
              class="text-dark-gray font-inter text-[18px] first-letter:uppercase"
            >
              {{ product[0].description }}
            </p>
            <div class="flex flex-col">
              <div
                v-for="el in product[0].characteristics"
                :key="el.id"
                class="w-full flex items-center justify-between py-[15px] border-b border-light-gray border-dashed"
              >
                <div
                  class="text-[16px] font-inter sm:text-[14px] font-bold text-black first-letter:uppercase"
                >
                  {{ el.name }}
                </div>
                <div
                  class="text-[16px] font-inter sm:text-[14px] font-bold text-dark-gray text-end uppercase"
                >
                  {{ el.value }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- PAGE LIST -->
      <div class="w-full bg-dark-gray h-1 opacity-30 mb-5"></div>
      <div
        class="w-full flex justify-between items-start mb-10 sm:mb-15 md:mb-20 xl:mb-25 3xl:mb-40"
      >
        <p class="text-dark-gray uppercase font-dacia opacity-30 tracking-[1%]">
          02/
        </p>
        <p class="text-dark-gray uppercase font-dacia opacity-30 tracking-[1%]">
          {{ t("myProduct") }}
        </p>
      </div>
      <div
        class="mx-auto max-w-[960px] text-2xl xs:text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-black text-center font-dacia font-bold"
      >
        {{ t("ourSimilarProduct") }}
      </div>
      <!-- CARD LIST -->
      <div
        class="grow flex flex-wrap items-stretch justify-center inner:justify-betweeen gap-2.5 lg:gap-7.5 mb-3 mt-10 md:mt-15 xl:mt-20 2xl:mt-25 3xl:mt-30"
      >
        <ProductCard v-for="el in products" :key="el.id" :el="el" />
      </div>
      <!-- LINK BUTTON -->
      <div
        class="w-[300px] sm:w-[390px] flex items-stretch justify-center h-16 md:mb-7.5 3xl:mb-16 mx-auto"
      >
        <svg
          width="17"
          height="64"
          viewBox="0 0 17 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 7.99999C0 3.58171 3.58172 0 8 0L18.5 0L18.5 64H15.3683C12.6972 64 10.2024 62.6669 8.71779 60.4465L1.34951 49.4258C0.469653 48.1099 0 46.5624 0 44.9794L0 7.99999Z"
            fill="#FAFAFA"
          />
          <path
            d="M8 0.5L18 0.5L18 63.5H15.3683C12.8642 63.5 10.5252 62.2503 9.13344 60.1686L1.76517 49.1479C0.940299 47.9142 0.5 46.4635 0.5 44.9794L0.5 7.99999C0.5 3.85785 3.85786 0.5 8 0.5Z"
            stroke="#66708D"
            strokeOpacity="0.3"
          />
        </svg>
        <a
          aria-label="all-btn"
          href="/catalog"
          class="flex items-center justify-center gap-2.5 border-y-[1.5px] border-y-light-gray -mx-1 grow"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.7373 9.7118V16.2696C4.7373 17.1385 5.20141 17.9421 5.95351 18.3761L11.6327 21.655C12.3858 22.0899 13.313 22.0899 14.0661 21.655L19.7453 18.3761C20.4974 17.9421 20.9615 17.1385 20.9615 16.2696V9.7118C20.9615 8.84197 20.4974 8.03927 19.7453 7.60435L14.0661 4.32546C13.313 3.89151 12.3858 3.89151 11.6327 4.32546L5.95351 7.60435C5.20141 8.03927 4.7373 8.84197 4.7373 9.7118Z"
              stroke="#01040E"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.6252 8.46484L12.8531 12.9609L5.08203 8.46484"
              stroke="#01040E"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12.8516 21.9998V12.9541"
              stroke="#01040E"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16.4244 6.0459L8.65234 10.542V13.2818"
              stroke="#01040E"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span class="font-bold uppercase text-black text-[18px]">{{
            t("allData")
          }}</span>
        </a>
        <svg
          width="17"
          height="64"
          viewBox="0 0 17 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 56C17 60.4183 13.4183 64 9 64H-1L-1 0H1.11542C3.71097 0 6.1452 1.25922 7.64489 3.37766L15.5295 14.5153C16.4862 15.8668 17 17.4818 17 19.1377L17 56Z"
            fill="#FAFAFA"
          />
          <path
            d="M9 63.5H-0.500002L-0.500002 0.5H1.11542C3.54875 0.5 5.83084 1.68052 7.2368 3.66656L15.1214 14.8042C16.0183 16.0712 16.5 17.5853 16.5 19.1377L16.5 56C16.5 60.1421 13.1421 63.5 9 63.5Z"
            stroke="#66708D"
            strokeOpacity="0.3"
          />
        </svg>
      </div>
    </Container>

    <Bookmarks />
    <!-- <ShoppingCart /> -->
  </section>
</template>
