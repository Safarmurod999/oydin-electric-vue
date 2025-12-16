<script setup>
defineProps({
  inlineStyle: {
    type: String,
    default: "",
  },
});
</script>
<template>
  <div :class="['container px-[15px] mx-auto', inlineStyle]"><slot /></div>
</template>
