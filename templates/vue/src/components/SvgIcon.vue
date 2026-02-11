<script setup lang="ts">
  defineProps<{
    name: string
    size?: number | string
    color?: string
  }>()
</script>

<template>
  <svg
    class="svg-icon"
    :style="{
      width: typeof size === 'number' ? `${size}px` : size || '1em',
      height: typeof size === 'number' ? `${size}px` : size || '1em',
      color: color || 'currentColor'
    }"
    aria-hidden="true"
  >
    <use :xlink:href="`#icon-${name}`" />
  </svg>
</template>

<style scoped>
  .svg-icon {
    display: inline-block;
    vertical-align: middle;
    fill: currentColor;
    overflow: hidden;
  }
</style>

