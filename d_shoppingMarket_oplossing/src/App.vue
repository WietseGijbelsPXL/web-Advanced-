<script setup></script>

<template>
  <div id="app">
    <header class="navbar">
      <div class="logo">Mijn Winkel</div>
      <nav class="nav-links">
        <RouterLink to="/">Shop</RouterLink>
      </nav>
    </header>
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
}

#app {
  min-height: 100vh;
  background: #f5f5f7;
  color: #222;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #1e88e5, #1565c0);
  color: #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.logo {
  font-weight: 700;
  font-size: 1.2rem;
}

.nav-links a {
  color: #e3f2fd;
  text-decoration: none;
  margin-left: 1rem;
  font-weight: 500;
}

.nav-links a.router-link-active {
  border-bottom: 2px solid #fff;
}

.main-content {
  padding: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
