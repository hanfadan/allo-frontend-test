export interface Rocket {
  id: string
  name: string
  description: string
  costPerLaunch: number
  country: string
  firstFlight: string
  image: string
  isCustom?: boolean
}

export interface NewRocketInput {
  name: string
  description: string
  country: string
  firstFlight: string
  costPerLaunch: number
  image: string
}
