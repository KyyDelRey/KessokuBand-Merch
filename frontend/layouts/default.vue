<template>
  <div
    class="min-h-screen bg-[#F4F3EE] text-[#0F0F0F] flex flex-col justify-between"
  >
    <TheHeader />
    <main class="flex-1">
      <slot />
    </main>
    <TheFooter />
  </div>
</template>
