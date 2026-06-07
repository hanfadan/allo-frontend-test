/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          background: '#000000',
          error: '#ffffff',
          primary: '#ffffff',
          secondary: '#f0f0fa',
          surface: '#0a0a0a',
          'on-background': '#ffffff',
          'on-error': '#000000',
          'on-primary': '#000000',
          'on-secondary': '#000000',
          'on-surface': '#ffffff',
        },
        dark: true,
      },
    },
  },
})
