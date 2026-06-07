<template>
  <RouterLink
    class="rocket-card"
    :to="`/rockets/${rocket.id}`"
  >
    <img
      alt=""
      class="rocket-image"
      :src="rocket.image"
    >

    <div class="rocket-content">
      <p class="micro-cap mb-2">
        {{ rocket.isCustom ? 'Added vehicle' : rocket.country }}
      </p>
      <h3 class="rocket-title">
        {{ rocket.name }}
      </h3>
      <p class="rocket-copy">
        {{ rocket.description }}
      </p>
      <span class="rocket-link">View details</span>
    </div>
  </RouterLink>
</template>


<script setup lang="ts">
  import { RouterLink } from 'vue-router'
  import type { Rocket } from '@/types/rocket'

  defineProps<{
    rocket: Rocket
  }>()
</script>

<style scoped>
.rocket-card {
  background: #0a0a0a;
  border: 1px solid #3a3a3f;
  border-radius: 4px;
  color: #ffffff;
  display: grid;
  grid-template-columns: minmax(180px, 0.9fr) minmax(0, 1fr);
  min-height: 320px;
  overflow: hidden;
  text-decoration: none;
}

.rocket-image {
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.rocket-content {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 32px;
}

.rocket-title {
  font-family: D-DIN-Bold, "Arial Narrow", Arial, Verdana, sans-serif;
  font-size: 34px;
  font-weight: 700;
  line-height: 1.08;
  margin: 0;
  text-transform: uppercase;
}

.rocket-copy {
  color: #f0f0fa;
  display: -webkit-box;
  font-size: 16px;
  line-height: 1.5;
  margin: 16px 0 24px;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.rocket-link {
  border: 1px solid #ffffff;
  border-radius: 32px;
  color: #ffffff;
  display: inline-flex;
  font-size: 13px;
  font-weight: 700;
  min-height: 50px;
  padding: 18px 24px;
  text-transform: uppercase;
}

@media (max-width: 960px) {
  .rocket-card {
    grid-template-columns: 1fr;
  }

  .rocket-image {
    aspect-ratio: 16 / 9;
    height: auto;
  }
}
</style>
