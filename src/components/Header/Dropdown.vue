<script setup>
defineProps({
  title: String,
  links: {
    type: Array,
    default: () => [],
  },
  navigation: Object,
});
</script>

<template>
  <div
    class="dropdown w-full xl:w-auto group relative flex flex-col items-start justify-center p-3"
  >
    <a
      aria-label="dropdown-link"
      class="dropdown-title flex items-center justify-center gap-3 transition duration-300 hover:text-blue"
      href="#"
    >
      <span class="font-inter uppercase">{{ title }}</span>

      <svg
        width="17"
        height="17"
        viewBox="0 0 17 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.625 6.2784L8.5 10.7207L4.375 6.2784"
          class="transition duration-300 group-hover:stroke-blue"
          stroke="#66708D"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </a>

    <ul
      class="dropdown-list static xl:absolute top-0 xl:top-[50px] left-0 xl:left-[50%] drop-shadow-none xl:drop-shadow-lg xl:-translate-x-[50%] w-auto xl:w-[200px] hidden group-hover:flex flex-col items-start xl:items-center justify-start gap-2 mt-[15px] xl:mt-0 bg-white p-4 rounded-lg transition duration-300"
    >
      <li v-for="(link, index) in links" :key="index" class="dropdown-item">
        <a
          aria-label="link"
          :href="link.path"
          class="inline-block font-inter uppercase transition duration-300 hover:text-blue text-center mx-auto"
        >
          {{ link.name }}
        </a>
      </li>
    </ul>
  </div>
</template>
