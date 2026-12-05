<template>
  <div class="perspective-[1000px] size-full">
    <div
      :class="{ 'rotate-y-180': flipped }"
      class="relative size-full transition-transform duration-600 transform-3d"
      @click="flipped = !flipped"
    >
      <div class="absolute inset-0 backface-hidden">
        <slot name="front" />
      </div>
      <div class="absolute inset-0 backface-hidden rotate-y-180">
        <slot name="back" />
      </div>
    </div>
  </div>
</template>
<script setup>
const flipped = ref(false);
</script>
