<template>
  <div
    class="min-h-screen min-w-0 flex flex-col justify-between"
    style="background-color: var(--bg-canvas); color: var(--text-main);"
  >
    <TheHeader />
    <main class="flex-1 min-w-0">
      <slot />
    </main>
    <TheFooter />
  </div>
</template>
