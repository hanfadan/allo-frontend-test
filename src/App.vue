<template>
  <v-app>
    <header class="site-nav">
      <RouterLink
        class="site-logo"
        to="/"
      >
        SPACEX
      </RouterLink>
      <nav class="site-links">
        <RouterLink to="/">
          Rockets
        </RouterLink>
        <a href="https://github.com/r-spacex/SpaceX-API">
          API
        </a>
      </nav>
    </header>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
  import { RouterLink } from 'vue-router'
</script>

<style>
:root {
  color: #ffffff;
  font-family: D-DIN, "Arial Narrow", Arial, Verdana, sans-serif;
  background: #000000;
}

body {
  background: #000000;
}

.v-application {
  background: #000000 !important;
  color: #ffffff;
  font-family: D-DIN, "Arial Narrow", Arial, Verdana, sans-serif !important;
}

.display-title {
  font-family: D-DIN-Bold, "Arial Narrow", Arial, Verdana, sans-serif;
  font-size: 80px;
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: 0;
  text-transform: uppercase;
}

.display-section {
  font-family: D-DIN-Bold, "Arial Narrow", Arial, Verdana, sans-serif;
  font-size: 48px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: 0;
  text-transform: uppercase;
}

.micro-cap {
  font-size: 12px;
  line-height: 2;
  letter-spacing: 0;
  text-transform: uppercase;
}

.ghost-pill {
  border: 1px solid #ffffff !important;
  border-radius: 32px !important;
  color: #ffffff !important;
  font-size: 13px !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
  min-height: 50px !important;
  padding: 0 24px !important;
  text-transform: uppercase !important;
}

.ghost-pill-light {
  border-color: #000000 !important;
  color: #000000 !important;
}

.site-nav {
  align-items: center;
  display: flex;
  justify-content: space-between;
  left: 0;
  padding: 24px 32px;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 20;
}

.site-logo,
.site-links a {
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0;
  text-decoration: none;
  text-transform: uppercase;
}

.site-logo {
  font-size: 22px;
}

.site-links {
  display: flex;
  gap: 24px;
}

@media (max-width: 900px) {
  .display-title {
    font-size: 60px;
  }
}

@media (max-width: 600px) {
  .display-title {
    font-size: 40px;
  }

  .display-section {
    font-size: 34px;
  }

  .site-nav {
    padding: 18px 20px;
  }

  .site-links {
    gap: 14px;
  }
}
</style>
