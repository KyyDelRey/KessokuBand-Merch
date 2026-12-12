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
          <NuxtLink to="/login" class="nb-btn-white inline-flex items-center justify-center px-2 sm:px-4 py-1.5 text-[11px] sm:text-xs">
            SIGN IN →
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Centered Card -->
    <main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-10">
      <div class="nb-card w-full max-w-md overflow-hidden">
        <!-- Card Accent Banner -->
        <div class="bg-[#38BDF8] text-[#0D0D11] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="nb-sticker bg-[#FFE600] text-[#0D0D11] mb-1">NEW FAN CLUB</span>
            <h1 class="font-display text-2xl uppercase tracking-tight">JOIN CREW</h1>
          </div>
          <span class="font-mono text-xs font-bold bg-[#0D0D11] text-[#38BDF8] px-2.5 py-1">
            FREE
          </span>
        </div>

        <div class="p-4 sm:p-8 space-y-4">
          <div
            v-if="errorMessage"
            class="bg-[#FF4D4D] text-[#0D0D11] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold"
          >
            {{ errorMessage }}
          </div>

          <form @submit.prevent="handleRegister" class="space-y-3.5 text-xs">
            <div>
              <label for="reg-name" class="block font-mono font-bold uppercase mb-1">
                Full Name
              </label>
              <input
                id="reg-name"
                v-model="name"
                type="text"
                required
                placeholder="e.g. Hitori Gotoh"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-email" class="block font-mono font-bold uppercase mb-1">
                Email Address
              </label>
              <input
                id="reg-email"
                v-model="email"
                type="email"
                required
                placeholder="bocchi@kessokuband.jp"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-phone" class="block font-mono font-bold uppercase mb-1">
                Phone Number
              </label>
              <input
                id="reg-phone"
                v-model="phone"
                type="text"
                placeholder="08xxxxxxxxxx"
                class="nb-input text-sm font-mono"
              />
            </div>

            <div>
              <label for="reg-address" class="block font-mono font-bold uppercase mb-1">
                Delivery Address
              </label>
              <input
                id="reg-address"
                v-model="address"
                type="text"
                placeholder="City / Delivery Address"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-password" class="block font-mono font-bold uppercase mb-1">
                Password
              </label>
              <input
                id="reg-password"
                v-model="password"
                type="password"
                required
                placeholder="Minimum 6 characters"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-confirm" class="block font-mono font-bold uppercase mb-1">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                v-model="confirmPassword"
                type="password"
                required
                placeholder="Re-enter password"
                class="nb-input text-sm"
              />
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="nb-btn-yellow w-full py-3.5 text-xs mt-2"
            >
              <span v-if="loading">CREATING ACCOUNT...</span>
              <span v-else>CREATE ACCOUNT →</span>
            </button>
          </form>

          <div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium">
            Already have an account?
            <NuxtLink to="/login" class="font-bold underline hover:text-[#FF5D8F] ml-1">
              SIGN IN →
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

const name = ref("");
const email = ref("");
const phone = ref("");
const address = ref("");
const password = ref("");
const confirmPassword = ref("");
const loading = ref(false);
const errorMessage = ref("");

onMounted(() => {
  initTheme();
});

const handleRegister = async () => {
  if (password.value !== confirmPassword.value) {
    errorMessage.value = "Password confirmation does not match";
    return;
  }

  loading.value = true;
  errorMessage.value = "";

  const res = await authStore.register({
    name: name.value,
    email: email.value,
    password: password.value,
    phone: phone.value,
    address: address.value,
  });

  loading.value = false;

  if (res.success) {
    navigateTo("/");
  } else {
    errorMessage.value = res.message;
  }
};
</script>
