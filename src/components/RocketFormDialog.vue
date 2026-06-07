<template>
  <v-dialog
    v-model="isOpen"
    max-width="680"
  >
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        class="ghost-pill"
        prepend-icon="mdi-plus"
        variant="text"
      >
        Add rocket
      </v-btn>
    </template>

    <v-card class="rocket-dialog">
      <v-card-title class="dialog-title">
        Add new rocket
      </v-card-title>
      <v-card-text>
        <v-form
          ref="formRef"
          @submit.prevent="submit"
        >
          <v-row>
            <v-col
              cols="12"
              md="6"
            >
              <v-text-field
                v-model="form.name"
                class="design-input"
                label="Rocket name"
                :rules="[required]"
                variant="outlined"
              />
            </v-col>
            <v-col
              cols="12"
              md="6"
            >
              <v-text-field
                v-model="form.country"
                class="design-input"
                label="Country"
                :rules="[required]"
                variant="outlined"
              />
            </v-col>
            <v-col
              cols="12"
              md="6"
            >
              <v-text-field
                v-model="form.firstFlight"
                class="design-input"
                label="First flight"
                type="date"
                :rules="[required]"
                variant="outlined"
              />
            </v-col>
            <v-col
              cols="12"
              md="6"
            >
              <v-text-field
                v-model.number="form.costPerLaunch"
                class="design-input"
                label="Cost per launch"
                min="0"
                prefix="$"
                type="number"
                :rules="[positiveNumber]"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="form.image"
                class="design-input"
                label="Image URL"
                :rules="[required]"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12">
              <v-textarea
                v-model="form.description"
                auto-grow
                class="design-input"
                label="Description"
                rows="3"
                :rules="[required]"
                variant="outlined"
              />
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn
          class="ghost-pill ghost-pill-light"
          variant="text"
          @click="isOpen = false"
        >
          Cancel
        </v-btn>
        <v-btn
          class="ghost-pill ghost-pill-light"
          prepend-icon="mdi-content-save"
          variant="text"
          @click="submit"
        >
          Save
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue'
  import type { NewRocketInput } from '@/types/rocket'

  const emit = defineEmits<{
    add: [rocket: NewRocketInput]
  }>()

  const DEFAULT_IMAGE = 'https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png'

  const isOpen = ref(false)
  const formRef = ref()
  const form = reactive<NewRocketInput>({
    name: '',
    description: '',
    country: '',
    firstFlight: '',
    costPerLaunch: 0,
    image: DEFAULT_IMAGE,
  })

  const required = (value: string) => Boolean(value) || 'Required field'
  const positiveNumber = (value: number) => value > 0 || 'Must be greater than 0'

  function resetForm () {
    form.name = ''
    form.description = ''
    form.country = ''
    form.firstFlight = ''
    form.costPerLaunch = 0
    form.image = DEFAULT_IMAGE
    formRef.value?.resetValidation()
  }

  async function submit () {
    const validation = await formRef.value?.validate()

    if (!validation?.valid) return

    emit('add', { ...form })
    resetForm()
    isOpen.value = false
  }
</script>

<style scoped>
.rocket-dialog {
  background: #ffffff;
  border-radius: 8px;
  color: #000000;
}

.dialog-title {
  font-family: D-DIN-Bold, "Arial Narrow", Arial, Verdana, sans-serif;
  font-size: 28px;
  font-weight: 700;
  padding: 24px 24px 8px;
  text-transform: uppercase;
}

.design-input :deep(.v-field) {
  background: #ffffff;
  border-radius: 4px;
  color: #000000;
}

.design-input :deep(.v-label),
.design-input :deep(.v-icon),
.design-input :deep(input),
.design-input :deep(textarea),
.design-input :deep(.v-field__input) {
  color: #000000;
}
</style>
