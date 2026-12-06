<template>
  <NuxtLayout>
    <div class="min-h-screen flex flex-col justify-between font-sans">
      <NuxtPage />
      <TheToast />
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useCartStore } from "~/stores/cart";

const authStore = useAuthStore();
const cartStore = useCartStore();
const { initTheme } = useTheme();

onMounted(async () => {
  initTheme();
  if (authStore.token) {
    await authStore.fetchMe();
    await cartStore.fetchCart();
  }
});
</script>
