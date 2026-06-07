<template>
  <main>
    <section class="hero-band">
      <v-img
        class="hero-image"
        cover
        src="https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png"
      >
        <div class="hero-content">
          <p class="micro-cap mb-2">
            SpaceX rockets
          </p>
          <h1 class="display-title">
            Rocket directory
          </h1>
          <p class="hero-copy">
            Browse mission vehicles from the SpaceX API, filter the fleet, and add a new rocket profile.
          </p>
          <RocketFormDialog @add="addRocket" />
        </div>
      </v-img>
    </section>

    <section class="mission-panel">
      <div class="section-heading">
        <div>
          <p class="micro-cap mb-1">
            Fleet manifest
          </p>
          <h2 class="display-section">
            Vehicles
          </h2>
        </div>

        <v-text-field
          v-model="state.filter"
          class="filter-input"
          clearable
          density="comfortable"
          hide-details
          label="Filter rockets"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
        />
      </div>

      <AppState
        v-if="state.status === 'loading'"
        message="Fetching the latest rocket data from the SpaceX API."
        title="Loading rockets"
        type="loading"
      />

      <AppState
        v-else-if="state.status === 'error'"
        :message="state.errorMessage"
        title="Unable to load rockets"
        type="error"
        @retry="fetchRockets(true)"
      />

      <AppState
        v-else-if="filteredRockets.length === 0"
        message="Try a different keyword or add a new rocket to the list."
        title="No rockets found"
        type="empty"
      />

      <div
        v-else
        class="rocket-grid"
      >
        <RocketCard
          v-for="rocket in filteredRockets"
          :key="rocket.id"
          :rocket="rocket"
        />
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
  import { onMounted } from 'vue'
  import AppState from '@/components/AppState.vue'
  import RocketCard from '@/components/RocketCard.vue'
  import RocketFormDialog from '@/components/RocketFormDialog.vue'
  import { useRocketStore } from '@/stores/rockets'

  const {
    state,
    filteredRockets,
    fetchRockets,
    addRocket,
  } = useRocketStore()

  onMounted(() => {
    fetchRockets()
  })
</script>

<style scoped>
.hero-band {
  background: #000000;
  min-height: 88vh;
}

.hero-image {
  min-height: 88vh;
}

.hero-content {
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  height: 88vh;
  justify-content: flex-end;
  margin: 0 auto;
  max-width: 1200px;
  padding: 120px 32px 72px;
}

.hero-copy {
  color: #f0f0fa;
  font-size: 16px;
  line-height: 1.7;
  margin: 18px 0 28px;
  max-width: 560px;
}

.mission-panel {
  background: #000000;
  margin: 0 auto;
  max-width: 1200px;
  padding: 64px 32px;
}

.section-heading {
  align-items: flex-start;
  display: flex;
  gap: 32px;
  justify-content: space-between;
  margin-bottom: 32px;
}

.filter-input {
  max-width: 380px;
}

.filter-input :deep(.v-field) {
  background: #ffffff;
  border-radius: 4px;
  color: #000000;
}

.filter-input :deep(.v-label),
.filter-input :deep(.v-icon),
.filter-input :deep(input) {
  color: #000000;
}

.rocket-grid {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 760px) {
  .section-heading {
    flex-direction: column;
  }

  .filter-input {
    max-width: none;
    width: 100%;
  }

  .rocket-grid {
    grid-template-columns: 1fr;
  }
}
</style>
