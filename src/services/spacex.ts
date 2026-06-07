import type { Rocket } from '@/types/rocket'

interface SpaceXRocket {
  id: string
  name: string
  description: string
  cost_per_launch: number
  country: string
  first_flight: string
  flickr_images: string[]
}

const ROCKETS_URL = 'https://api.spacexdata.com/v4/rockets'
const FALLBACK_IMAGE = 'https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png'
const REQUEST_TIMEOUT_MS = 15_000

export async function getRockets (): Promise<Rocket[]> {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(ROCKETS_URL, { signal: controller.signal })

    if (!response.ok) {
      throw new Error('Unable to fetch rockets from SpaceX.')
    }

    const rockets = await response.json() as SpaceXRocket[]

    return rockets.map(rocket => ({
      id: rocket.id,
      name: rocket.name,
      description: rocket.description,
      costPerLaunch: rocket.cost_per_launch,
      country: rocket.country,
      firstFlight: rocket.first_flight,
      image: rocket.flickr_images[0] ?? FALLBACK_IMAGE,
    }))
  } finally {
    window.clearTimeout(timeoutId)
  }
}
