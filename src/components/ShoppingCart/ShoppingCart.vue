<script setup>
import { computed, ref } from "vue";
import { useTranslation } from "i18next-vue";
import { useRouter } from "vue-router";
import { toast } from "sonner";
import { cartStore } from "../../store/cart";

const { t, i18next } = useTranslation();
const store = cartStore();
const router = useRouter();

const uzPhoneMask = (event) => {
  let value = event.target.value.replace(/\D/g, "");

  if (value.startsWith("998")) {
    value = value.slice(3);
  }

  let result = "+998 ";

  if (value.length > 0) result += "(" + value.slice(0, 2);
  if (value.length >= 2) result += ") ";
  if (value.length > 2) result += value.slice(2, 5);
  if (value.length >= 5) result += " ";
  if (value.length > 5) result += value.slice(5, 7);
  if (value.length >= 7) result += " ";
  if (value.length > 7) result += value.slice(7, 9);

  event.target.value = result.trim();
};
const inputRef = ref(null);

const isModalOpen = computed(() => store.cart.isModalOpen);
const cart = computed(() => store.cart.cart);
const name = computed(() => store.cart.name);
const phone_number = computed(() => store.cart.phone_number);
const email = computed(() => store.cart.email);
const status = computed(() => store.cart.status);

const handleSubmit = (e) => {
  e.preventDefault();

  const newData = {
    name: name.value,
    phone_number: phone_number.value,
    email: email.value,
    status: status.value,
    cart: cart.value,
  };

  if (newData?.phone_number.length === 19) {
    if (newData?.cart.length > 0) {
      store.addData({
        apiEndpoint: "/orders/",
        newData,
      });
      toast.success("Buyurtma muvaffaqiyatli qabul qilindi!", {
        position: "top-right",
      });
      store.setIsModalOpen(false);
    } else {
      toast.error("Savatchangiz bo‘sh!", { position: "top-right" });
    }
  } else {
    toast.error("Telefon raqamni to‘liq kiriting!", { position: "top-right" });
  }
};
</script>

<template>
  <div
    class="fixed top-0 left-0 z-50 w-full h-dvh bg-blur backdrop-blur transition duration-300"
    :class="store.isModalOpen ? 'flex' : 'hidden'">
    <div
      class="fixed sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-full rounded-2xl h-full sm:h-auto sm:max-w-[670px] bg-[#FDFDFD] p-5 sm:p-10">
      <div class="relative w-full max-h-[85vh] cart overflow-y-scroll">
        <button
          class="flex bg-blue -mb-5 rounded-full p-3 ms-auto"
          @click="store.setIsModalOpen(false)">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M5 5L15 15"
              stroke="#F8F9FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round" />
            <path
              d="M15 5L5 15"
              stroke="#F8F9FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round" />
          </svg>
        </button>

        <div class="text-black font-bold text-[16px] sm:text-[28px] mb-[30px]">
          {{ t("yourOrder") }}:
        </div>

        <div class="bg-[#E4E9F0] w-full h-0.5 mb-7.5"></div>

        <ul class="space-y-4 max-h-[390px] overflow-y-scroll">
          <li v-for="el in store.cart" :key="el.id" class="flex items-center gap-5">
            <div
              class="min-w-20 size-20 sm:size-[120px] flex items-center justify-center bg-[#EBEBEB] p-3 rounded-xl cursor-pointer"
              @click="
                router.push(`/catalog/${el.id}`);
                store.setIsModalOpen(false);
                store.setBookmarkOpen(false);
              ">
              <img v-if="el.image" :src="el.image" class="h-full" />
              <p v-else>{{ t("noImage") }}</p>
            </div>

            <div class="text-[16px] sm:text-[22px] font-semibold text-black">
              {{ el[`name_${i18next.language}`] }}
            </div>

            <button
              class="ms-auto border rounded-full p-[11px]"
              @click="store.removeItem(el.id)">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M5 5L15 15"
                  stroke="#01040E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
                <path
                  d="M15 5L5 15"
                  stroke="#01040E"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
              </svg>
            </button>
          </li>

          <p v-if="store.cart.length === 0" class="text-[22px] text-center">
            {{ t("saveNoteFound") }}
          </p>
        </ul>

        <div class="bg-[#E4E9F0] w-full h-0.5 my-[30px]"></div>

        <form class="flex flex-col gap-[15px]" @submit="handleSubmit">
          <input
            class="w-full bg-[#F8F9FF] px-10 h-[74px] rounded-[14px]"
            :placeholder="t('firstName')"
            :value="store.name"
            @change="
              (e) => {
                if (/\\d/.test(e.target.value)) {
                  toast.error('Raqam kiritish mumkin emas!');
                } else {
                  store.setName(e.target.value);
                }
              }
            "
            required />

          <input
            ref="inputRef"
            class="w-full bg-[#F8F9FF] px-10 h-[74px] rounded-[14px]"
            placeholder="+998"
            :value="store.phone_number"
            @input="(e) => store.setPhoneNumber(e.target.value)"
            required />

          <input
            type="email"
            class="w-full bg-[#F8F9FF] px-10 h-[74px] rounded-[14px]"
            :placeholder="t('email')"
            :value="store.email"
            @input="(e) => store.setEmail(e.target.value)"
            required />

          <textarea
            class="w-full bg-[#F8F9FF] px-10 py-[15px] h-[104px] rounded-[14px] resize-none"
            :placeholder="t('massages')"
            :value="store.status"
            @input="(e) => store.setStatus(e.target.value)"
            required />

          <button
            type="submit"
            class="w-full py-[21px] bg-blue text-white uppercase rounded-xl">
            {{ t("makePurchase") }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
