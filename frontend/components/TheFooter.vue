<template>
  <footer
    class="mt-16 border-t-[3px] bg-[#0F0F0F] text-[#F4F3EE]" style="border-color: var(--border-main);"
  >
    <!-- Pre-Footer Newsletter Band -->
    <div
      class="bg-[#FF5D8F] text-[#0D0D11] border-b-[3px] py-8"
      style="border-color: var(--border-main);"
    >
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      >
        <div class="md:col-span-5 min-w-0">
          <span class="nb-sticker bg-[#FFE600] text-[#0F0F0F] mb-2"
            >STARRY DISPATCH</span
          >
          <h4 class="font-display text-xl sm:text-2xl uppercase tracking-tight">
            NEVER MISS A KESSOKU DROP
          </h4>
          <p class="text-xs font-bold mt-1">
            Get notified on Shimokitazawa STARRY gig dates, vinyl pressings, and
            tour merch restocks.
          </p>
        </div>

        <div class="md:col-span-7 min-w-0">
          <form
            @submit.prevent="handleSubscribe"
            class="flex flex-col sm:flex-row gap-3"
          >
            <input
              v-model="newsletterEmail"
              type="email"
              placeholder="Enter your email for tour & drop alerts..."
              required
              class="nb-input flex-1"
            />
            <button
              type="submit"
              class="nb-btn-yellow px-6 py-3 text-xs whitespace-nowrap"
            >
              JOIN THE LIST →
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Main Footer Columns -->
    <div
      class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-xs [&>div]:min-w-0"
    >
      <!-- Brand Info -->
      <div class="col-span-2 md:col-span-1 space-y-3">
        <div
          class="inline-block bg-[#FF5D8F] text-[#0F0F0F] border-2 border-white px-2.5 py-1 font-display text-lg uppercase"
        >
          KESSOKU//BAND
        </div>
        <p class="text-neutral-300 leading-relaxed font-medium">
          Kessoku Band Merch Division — Shimokitazawa, Tokyo. Official apparel,
          vinyl pressings, and live house gear.
        </p>
        <div
          class="font-mono text-[11px] bg-[#1A1A1A] border-2 border-[#38BDF8] p-3 text-[#38BDF8]"
        >
          LIVE HOUSE STARRY // TOKYO
        </div>
      </div>

      <!-- Shop -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#FFE600] mb-4"
        >
          Merch Catalog
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li>
            <NuxtLink
              to="/products"
              class="hover:text-[#FFE600] transition-colors"
              >All Official Merch</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?sort=latest"
              class="hover:text-[#FFE600] transition-colors"
              >Latest Drops</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?sort=popular"
              class="hover:text-[#FFE600] transition-colors"
              >Fan Favorites</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/wishlist"
              class="hover:text-[#FFE600] transition-colors"
              >Saved Wishlist</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Account -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#FF5D8F] mb-4"
        >
          Fan Account
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li>
            <NuxtLink
              to="/profile"
              class="hover:text-[#FF5D8F] transition-colors"
              >Crew Profile</NuxtLink
            >
          </li>
          <li>
            <NuxtLink to="/cart" class="hover:text-[#FF5D8F] transition-colors"
              >Shopping Bag</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/checkout"
              class="hover:text-[#FF5D8F] transition-colors"
              >Checkout</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/orders"
              class="hover:text-[#FF5D8F] transition-colors"
              >Order Manifest</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Portal & Info -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#38BDF8] mb-4"
        >
          STARRY Records
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li>
            <NuxtLink to="/login" class="hover:text-[#38BDF8] transition-colors"
              >Sign In</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/register"
              class="hover:text-[#38BDF8] transition-colors"
              >Join Fan Club</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/admin"
              class="text-[#FFE600] hover:underline font-bold"
              >STARRY Admin Portal →</NuxtLink
            >
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t-2 py-5" style="border-color: #333;">
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono"
      >
        <p class="text-neutral-400">
          © 2026 <strong class="text-[#FF5D8F]">KESSOKU BAND</strong> / STARRY
          RECORDS. ALL RIGHTS RESERVED.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="bg-[#FFE600] text-[#0F0F0F] px-2 py-0.5 font-bold"
            >BOCCHI</span
          >
          <span class="bg-[#FF5D8F] text-[#0F0F0F] px-2 py-0.5 font-bold"
            >NIJIKA</span
          >
          <span class="bg-[#38BDF8] text-[#0F0F0F] px-2 py-0.5 font-bold"
            >RYO</span
          >
          <span class="bg-[#FF4D4D] text-[#0F0F0F] px-2 py-0.5 font-bold"
            >KITA</span
          >
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useToast } from "~/composables/useToast";

const { showToast } = useToast();
const newsletterEmail = ref("");

const handleSubscribe = () => {
  if (newsletterEmail.value) {
    showToast("Subscribed to Kessoku Band // STARRY Drop Alerts!", "success");
    newsletterEmail.value = "";
  }
};
</script>
