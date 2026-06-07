<template>
  <main class="detail-page">
    <AppState
      v-if="state.status === 'loading'"
      message="Fetching rocket details from the SpaceX API."
      title="Loading rocket"
      type="loading"
    />

    <AppState
      v-else-if="state.status === 'error'"
      :message="state.errorMessage"
      title="Unable to load rocket"
      type="error"
      @retry="fetchRockets(true)"
    />

    <AppState
      v-else-if="!rocket"
      message="The selected rocket is not available in the current list."
      title="Rocket not found"
      type="empty"
    />

    <article
      v-else
      class="detail-shell"
    >
      <section class="detail-hero">
        <v-img
          class="detail-image"
          cover
          :src="rocket.image"
        >
          <div class="detail-hero-content">
            <v-btn
              class="ghost-pill mb-8"
              prepend-icon="mdi-arrow-left"
              to="/"
              variant="text"
            >
              Back to rockets
            </v-btn>

            <p class="micro-cap mb-2">
              {{ rocket.isCustom ? 'Added vehicle' : rocket.country }}
            </p>
            <h1 class="display-title">
              {{ rocket.name }}
            </h1>
            <p class="detail-copy">
              {{ rocket.description }}
            </p>
          </div>
        </v-img>
      </section>

      <section class="detail-manifest">
        <div
          v-for="item in details"
          :key="item.label"
          class="manifest-item"
        >
          <p class="micro-cap mb-1">
            {{ item.label }}
          </p>
          <p class="manifest-value">
            {{ item.value }}
          </p>
        </div>
      </section>
    </article>
  </main>
</template>

<script setup lang="ts">
  import { computed, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import AppState from '@/components/AppState.vue'
  import { useRocketStore } from '@/stores/rockets'

  const route = useRoute()
  const {
    state,
    fetchRockets,
    findRocketById,
  } = useRocketStore()

  const rocketId = computed(() => {
    const param = route.params.id
    return Array.isArray(param) ? param[0] : param
  })
  const rocket = computed(() => findRocketById(rocketId.value))
  const currencyFormatter = new Intl.NumberFormat('en-US', {
    currency: 'USD',
    maximumFractionDigits: 0,
    style: 'currency',
  })

  const details = computed(() => {
    if (!rocket.value) return []

    return [
      {
        label: 'Cost per launch',
        value: currencyFormatter.format(rocket.value.costPerLaunch),
      },
      {
        label: 'Country',
        value: rocket.value.country,
      },
      {
        label: 'First flight',
        value: rocket.value.firstFlight,
      },
    ]
  })

  onMounted(() => {
    fetchRockets()
  })
</script>

<style scoped>
.detail-page {
  background: #000000;
  min-height: 100vh;
}

.detail-shell {
  background: #000000;
}

.detail-hero,
.detail-image {
  min-height: 88vh;
}

.detail-hero-content {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  height: 88vh;
  justify-content: flex-end;
  margin: 0 auto;
  max-width: 1200px;
  padding: 120px 32px 72px;
}

.detail-copy {
  color: #f0f0fa;
  font-size: 16px;
  line-height: 1.7;
  margin: 18px 0 0;
  max-width: 720px;
}

.detail-manifest {
  display: grid;
  gap: 1px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 0 auto;
  max-width: 1200px;
  padding: 48px 32px 64px;
}

.manifest-item {
  border: 1px solid #3a3a3f;
  padding: 24px;
}

.manifest-value {
  font-family: D-DIN-Bold, "Arial Narrow", Arial, Verdana, sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.15;
  margin: 0;
  text-transform: uppercase;
}

@media (max-width: 760px) {
  .detail-manifest {
    grid-template-columns: 1fr;
  }
}
</style>
