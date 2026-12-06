<template>
  <div
    class="min-h-screen flex flex-col justify-between"
    style="background-color: var(--bg-canvas); color: var(--text-main);"
  >
    <TheHeader />
    <main class="flex-1">
      <slot />
    </main>
    <TheFooter />
  </div>
</template>
