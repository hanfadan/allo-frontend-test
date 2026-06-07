import { computed, reactive, ref } from 'vue'
import { getRockets } from '@/services/spacex'
import type { NewRocketInput, Rocket } from '@/types/rocket'

type LoadState = 'idle' | 'loading' | 'success' | 'error'

const rockets = ref<Rocket[]>([])
const status = ref<LoadState>('idle')
const errorMessage = ref('')
const filter = ref('')

const state = reactive({
  rockets,
  status,
  errorMessage,
  filter,
})

const filteredRockets = computed(() => {
  const keyword = state.filter.trim().toLowerCase()

  if (!keyword) return state.rockets

  return state.rockets.filter(rocket => {
    const searchableText = [
      rocket.name,
      rocket.description,
      rocket.country,
      rocket.firstFlight,
    ].join(' ').toLowerCase()

    return searchableText.includes(keyword)
  })
})

async function fetchRockets (force = false) {
  if (state.status === 'loading') return
  if (!force && state.status === 'success') return

  state.status = 'loading'
  state.errorMessage = ''

  try {
    const apiRockets = await getRockets()
    const customRockets = state.rockets.filter(rocket => rocket.isCustom)
    state.rockets = [...customRockets, ...apiRockets]
    state.status = 'success'
  } catch (error) {
    state.errorMessage = error instanceof Error
      ? error.message
      : 'Something went wrong while loading rockets.'
    state.status = 'error'
  }
}

function addRocket (input: NewRocketInput) {
  const rocket: Rocket = {
    ...input,
    id: `custom-${crypto.randomUUID()}`,
    isCustom: true,
  }

  state.rockets = [rocket, ...state.rockets]
}

function findRocketById (id?: string) {
  if (!id) return undefined

  return state.rockets.find(rocket => rocket.id === id)
}

export function useRocketStore () {
  return {
    state,
    filteredRockets,
    fetchRockets,
    addRocket,
    findRocketById,
  }
}
