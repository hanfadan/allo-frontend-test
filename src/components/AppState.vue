<template>
  <div class="app-state">
    <v-progress-circular
      v-if="type === 'loading'"
      color="white"
      indeterminate
      size="48"
    />

    <v-icon
      v-else
      color="white"
      :icon="icon"
      size="44"
    />

    <h2 class="state-title mt-4">
      {{ title }}
    </h2>
    <p class="state-copy mt-1 mb-0">
      {{ message }}
    </p>

    <v-btn
      v-if="type === 'error'"
      class="ghost-pill mt-5"
      prepend-icon="mdi-reload"
      variant="text"
      @click="$emit('retry')"
    >
      Retry
    </v-btn>
  </div>
</template>

<script setup lang="ts">
  const props = defineProps<{
    type: 'loading' | 'error' | 'empty'
    title: string
    message: string
  }>()

  defineEmits<{
    retry: []
  }>()

  const icon = props.type === 'error'
    ? 'mdi-alert-circle-outline'
    : 'mdi-rocket-outline'
</script>

<style scoped>
.app-state {
  align-items: center;
  background: #0a0a0a;
  border: 1px solid #3a3a3f;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 320px;
  padding: 32px 16px;
  text-align: center;
}

.state-title {
  font-family: D-DIN-Bold, "Arial Narrow", Arial, Verdana, sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  text-transform: uppercase;
}

.state-copy {
  color: #f0f0fa;
  font-size: 16px;
  line-height: 1.5;
}
</style>
