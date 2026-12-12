<template>
  <div class="min-h-screen bg-halftone text-[var(--text-main)] flex flex-col justify-between transition-colors duration-150">
    <!-- Mini Header -->
    <header class="bg-[var(--bg-surface)] border-b-[3px] border-[var(--border-main)] py-3.5">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-3">
        <NuxtLink to="/" class="flex items-center gap-3">
          <div class="px-2.5 py-1.5 bg-[#FF5D8F] text-[#0D0D11] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] font-display text-base sm:text-lg uppercase leading-none">
            KESSOKU<span class="block sm:inline">//MERCH</span>
          </div>
        </NuxtLink>
        <div class="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            @click="toggleTheme"
            class="nb-btn-white inline-flex items-center justify-center px-2 sm:px-3 py-1.5 font-mono text-[11px]"
          >
            {{ isDark ? "☀ LIGHT" : "☾ DARK" }}
          </button>
          <NuxtLink to="/" class="nb-btn-white inline-flex items-center justify-center px-2 sm:px-4 py-1.5 text-[11px] sm:text-xs">
            ← STORE
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Centered Card -->
    <main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-12">
      <div class="nb-card w-full max-w-md overflow-hidden">
        <!-- Card Accent Banner -->
        <div class="bg-[#FF5D8F] text-[#0D0D11] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="nb-sticker bg-[#FFE600] text-[#0D0D11] mb-1">STARRY PASS</span>
            <h1 class="font-display text-2xl uppercase tracking-tight">SIGN IN</h1>
          </div>
          <span class="font-mono text-xs font-bold bg-[#0D0D11] text-[#FFE600] px-2.5 py-1">
            2026
          </span>
        </div>

        <div class="p-4 sm:p-8 space-y-5">
          <div
            v-if="errorMessage"
            class="bg-[#FF4D4D] text-[#0D0D11] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold"
          >
            {{ errorMessage }}
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4 text-xs">
            <div>
              <label for="login-email" class="block font-mono font-bold uppercase mb-1.5">
                Email Address
              </label>
              <input
                id="login-email"
                v-model="email"
                type="email"
                required
                placeholder="admin@kessokuband.jp or bocchi@kessokuband.jp"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="login-password" class="block font-mono font-bold uppercase mb-1.5">
                Password
              </label>
              <input
                id="login-password"
                v-model="password"
                type="password"
                required
                placeholder="Enter password (default: password123)"
                class="nb-input text-sm"
              />
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="nb-btn-yellow w-full py-3.5 text-xs mt-2"
            >
              <span v-if="loading">SIGNING IN...</span>
              <span v-else>SIGN IN TO KESSOKU//MERCH →</span>
            </button>
          </form>

          <!-- Quick Demo Accounts -->
          <div class="bg-[var(--bg-muted)] border-[3px] border-[var(--border-main)] p-4 space-y-2.5 text-xs">
            <p class="font-mono font-bold uppercase text-[11px]">
              ⚡ Quick Test Accounts:
            </p>
            <div class="flex flex-col min-[360px]:flex-row gap-2">
              <button
                type="button"
                @click="fillAdmin"
                class="nb-btn-cyan flex-1 py-2 text-[11px]"
              >
                DEMO ADMIN
              </button>
              <button
                type="button"
                @click="fillUser"
                class="nb-btn-white flex-1 py-2 text-[11px]"
              >
                DEMO BOCCHI
              </button>
            </div>
          </div>

          <div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium">
            New to Kessoku Band Merch?
            <NuxtLink to="/register" class="font-bold underline hover:text-[#FF5D8F] ml-1">
              CREATE AN ACCOUNT →
            </NuxtLink>
          </div>
        </div>
      </div>
    </main>

    <!-- Mini Footer -->
    <footer class="bg-[var(--bg-surface)] text-[var(--text-muted)] border-t-[3px] border-[var(--border-main)] px-4 py-4 text-center font-mono text-[11px]">
      © 2026 <span class="text-[#FF5D8F] font-bold">KESSOKU BAND</span> / STARRY RECORDS. ALL RIGHTS RESERVED.
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";

definePageMeta({
  layout: false,
});

const authStore = useAuthStore();
const { isDark, toggleTheme, initTheme } = useTheme();

const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMessage = ref("");

onMounted(() => {
  initTheme();
});

const fillAdmin = () => {
  email.value = "admin@kessokuband.jp";
  password.value = "password123";
};

const fillUser = () => {
  email.value = "bocchi@kessokuband.jp";
  password.value = "password123";
};

const handleLogin = async () => {
  loading.value = true;
  errorMessage.value = "";

  const res = await authStore.login({
    email: email.value,
    password: password.value,
  });

  loading.value = false;

  if (res.success) {
    if (res.user?.role === "admin") {
      navigateTo("/admin");
    } else {
      navigateTo("/");
    }
  } else {
    errorMessage.value = res.message;
  }
};
</script>
