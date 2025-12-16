<script setup>
import { useTranslation } from "i18next-vue";
import { computed, ref } from "vue";

const { t } = useTranslation();
const props = defineProps({
  title: String,
  offset: Number,
  array: Array,
  handleFunction: Function,
  type: [Array, String],
});

const toggleDrop = ref(true);
let slice = ref(props.array.slice(0, props.offset));
const last = ref(props.offset);

const typeRef = computed(() => props.type);

const handleOffset = () => {
  if (last.value < props.array.length) {
    slice.value = slice.value.concat(
      props.array.slice(last.value, last.value + props.offset)
    );
    last.value += props.offset;
  } else {
    slice.value = slice.value.slice(0, props.offset);
    last.value = props.offset;
  }
};
</script>
<template>
  <div
    class="w-full md:w-[300px] 3xl:min-w-[396px] border border-[#BAC0D0] rounded-lg p-6 pb-8 bg-gray mb-6"
  >
    <div
      class="flex justify-between items-center gap-[15px] border-b border-[#BAC0D0] pb-3 cursor-pointer"
      @click="toggleDrop = !toggleDrop"
    >
      <div class="text-[18px] font-semibold uppercase text-black font-inter">
        {{ title }}
      </div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19 8.5L12 15.5L5 8.5"
          stroke="#66708D"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>

    <ul
      :class="['mt-6 space-y-3', toggleDrop ? 'flex flex-col' : 'hidden']"
    >
      <li
        v-for="item in slice"
        :key="item.id"
        class="flex items-center justify-start gap-2.5"
      >
        <input
          type="checkbox"
          :name="`checkbox-${item.id + item.name}`"
          :id="`checkbox-${item.id + item.name}`"
          :checked="typeRef.includes(`${item.id}`)"
          class="rounded-sm size-6 border border-[#BAC0D0] cursor-pointer"
          @change="() => handleFunction(`${item.id}`)"
        />
        <label
          :for="`checkbox-${item.id + item.name}`"
          class="font-inter font-semibold text-black first-letter:uppercase cursor-pointer"
        >
          {{ item.name }}
        </label>
      </li>
    </ul>
    <div
      :class="[
        'flex mt-6 font-inter font-semibold text-blue border-b border-blue max-w-[150px]',
        toggleDrop ? 'flex flex-col' : 'hidden',
        'cursor-pointer',
      ]"
      @click="handleOffset"
    >
      {{
        array.length > slice.length
          ? `${t("showMore")} : ${array.length - slice.length}`
          : `${t("close")}`
      }}
    </div>
  </div>
</template>
