<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-6">
    <!-- 1. Hero Banner Slider -->
    <div class="relative border-2 sm:border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-card)] sm:shadow-[6px_6px_0px_var(--shadow-card)] overflow-hidden h-[520px] sm:h-[580px] md:h-[400px] bg-[var(--bg-muted)] text-[var(--text-main)] group">
      <div v-if="slides.length > 0" class="w-full h-full relative">
        <transition-group name="fade">
          <div
            v-for="(slide, index) in slides"
            :key="slide.id"
            v-show="currentIndex === index"
            class="absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-between gap-4 p-4 pb-20 sm:p-10 sm:pb-20 md:p-14 cursor-pointer bg-halftone"
            @click="navigateSlide(slide.link_url)"
          >
            <!-- Left Text Content -->
            <div class="z-10 w-full md:w-auto md:flex-1 min-w-0 max-w-xl space-y-3 sm:space-y-4">
              <span class="nb-sticker bg-[#FF5D8F] text-[#0D0D11] -rotate-1">
                LIMITED DROP // SEASON 2026
              </span>
              <h2 class="font-display text-xl sm:text-4xl md:text-5xl tracking-tight leading-none uppercase text-[var(--text-main)] [overflow-wrap:anywhere]">
                <span class="max-w-full bg-[#FFE600] px-2 py-0.5 border-[3px] border-[#0D0D11] inline-block text-[#0D0D11] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)]">
                  {{ slide.title }}
                </span>
              </h2>
              <p class="text-xs sm:text-sm text-[var(--text-main)] font-bold max-w-md hidden sm:block bg-[var(--bg-surface)] border-2 border-[var(--border-main)] px-3 py-1.5">
                Official merch drops, heavyweight apparel, and curated collectibles. Fast nationwide dispatch.
              </p>
              <div class="pt-1">
                <button
                  type="button"
                  class="nb-btn-yellow w-full sm:w-auto justify-center px-6 py-3 text-xs flex items-center gap-2"
                >
                  <span>SHOP THE DROP</span>
                  <svg class="w-4 h-4 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Right Hero Image -->
            <div class="relative w-36 sm:w-52 md:w-80 max-w-full aspect-square bg-[var(--bg-surface)] border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-card)] sm:shadow-[5px_5px_0px_var(--shadow-card)] p-3 flex items-center justify-center flex-shrink-0">
              <img
                :src="slide.image_url"
                :alt="slide.title"
                class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                loading="eager"
              />
            </div>
          </div>
        </transition-group>

        <!-- Navigation Arrows -->
        <button
          type="button"
          @click.stop="prevSlide"
          class="absolute left-3 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 min-w-11 min-h-11 bg-[var(--bg-surface)] hover:bg-[#FFE600] text-[var(--text-main)] hover:text-[#0D0D11] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] p-2 z-20 transition-colors"
          aria-label="Previous Slide"
        >
          <svg class="w-5 h-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <button
          type="button"
          @click.stop="nextSlide"
          class="absolute right-3 bottom-4 md:bottom-auto md:top-1/2 md:-translate-y-1/2 min-w-11 min-h-11 bg-[var(--bg-surface)] hover:bg-[#FFE600] text-[var(--text-main)] hover:text-[#0D0D11] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] p-2 z-20 transition-colors"
          aria-label="Next Slide"
        >
          <svg class="w-5 h-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>

        <!-- Dots Indicator -->
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          <button
            v-for="(_, index) in slides"
            :key="index"
            type="button"
            @click.stop="currentIndex = index"
            :aria-label="`Go to slide ${index + 1}`"
            :class="[
              'h-3 border-2 border-[var(--border-main)] transition-all duration-200',
              currentIndex === index ? 'w-8 bg-[#FFE600]' : 'w-3 bg-[var(--bg-surface)] hover:bg-[#FF5D8F]'
            ]"
          />
        </div>
      </div>
    </div>

    <!-- 2. Value Proposition 4-Column Bar -->
    <div class="nb-card p-3 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
      <div class="min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
        <div class="w-11 h-11 bg-[#FFE600] text-[#0D0D11] border-[3px] border-[var(--border-main)] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path>
          </svg>
        </div>
        <div>
          <h4 class="font-bold text-xs uppercase tracking-wide text-[var(--text-main)]">Free Delivery</h4>
          <p class="font-mono text-[11px] text-[var(--text-muted)]">Orders over Rp 200.000</p>
        </div>
      </div>

      <div class="min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
        <div class="w-11 h-11 bg-[#FF5D8F] text-[#0D0D11] border-[3px] border-[var(--border-main)] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
        </div>
        <div>
          <h4 class="font-bold text-xs uppercase tracking-wide text-[var(--text-main)]">30-Day Returns</h4>
          <p class="font-mono text-[11px] text-[var(--text-muted)]">Easy merch exchange</p>
        </div>
      </div>

      <div class="min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
        <div class="w-11 h-11 bg-[#38BDF8] text-[#0D0D11] border-[3px] border-[var(--border-main)] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
          </svg>
        </div>
        <div>
          <h4 class="font-bold text-xs uppercase tracking-wide text-[var(--text-main)]">100% Authentic</h4>
          <p class="font-mono text-[11px] text-[var(--text-muted)]">Official licensed gear</p>
        </div>
      </div>

      <div class="min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
        <div class="w-11 h-11 bg-[#0D0D11] text-[#FFE600] border-[3px] border-[var(--border-main)] flex items-center justify-center flex-shrink-0">
          <svg class="w-5 h-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
          </svg>
        </div>
        <div>
          <h4 class="font-bold text-xs uppercase tracking-wide text-[var(--text-main)]">24/7 Crew Support</h4>
          <p class="font-mono text-[11px] text-[var(--text-muted)]">Dedicated order line</p>
        </div>
      </div>
    </div>

    <!-- 3. Three Featured Promo Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div
        @click="navigateTo('/products?category_id=1')"
        class="nb-card-hover bg-[#FFE600] text-[#0D0D11] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 cursor-pointer group"
      >
        <div>
          <span class="nb-sticker bg-[#0D0D11] text-[#FFE600] mb-2">EXCLUSIVE DROP</span>
          <h3 class="font-display text-base leading-tight uppercase">Smart Watches &amp; Gear</h3>
          <p class="font-mono text-[11px] font-bold mt-1">From Rp 350.000</p>
          <span class="inline-block mt-3 text-xs font-bold uppercase underline">Discover Now →</span>
        </div>
        <div class="w-24 h-24 bg-[var(--bg-surface)] border-2 border-[var(--border-main)] p-1 flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&auto=format&fit=crop&q=80"
            alt="Smart Watch"
            class="w-full h-full object-contain group-hover:scale-105 transition-transform"
          />
        </div>
      </div>

      <div
        @click="navigateTo('/products?category_id=2')"
        class="nb-card-hover bg-[#FF5D8F] text-[#0D0D11] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 cursor-pointer group"
      >
        <div>
          <span class="nb-sticker bg-[var(--bg-surface)] text-[var(--text-main)] mb-2">HOT DROP</span>
          <h3 class="font-display text-base leading-tight uppercase">Studio Audio &amp; Tees</h3>
          <p class="font-mono text-[11px] font-bold mt-1">Up to 40% OFF</p>
          <span class="inline-block mt-3 text-xs font-bold uppercase underline">Shop Deals →</span>
        </div>
        <div class="w-24 h-24 bg-[var(--bg-surface)] border-2 border-[var(--border-main)] p-1 flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80"
            alt="Headphones"
            class="w-full h-full object-contain group-hover:scale-105 transition-transform"
          />
        </div>
      </div>

      <div
        @click="navigateTo('/products?category_id=1')"
        class="nb-card-hover bg-[#38BDF8] text-[#0D0D11] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 cursor-pointer group"
      >
        <div>
          <span class="nb-sticker bg-[#FFE600] text-[#0D0D11] mb-2">PRO SERIES</span>
          <h3 class="font-display text-base leading-tight uppercase">Creator Workstations</h3>
          <p class="font-mono text-[11px] font-bold mt-1">Starting Rp 8.000.000</p>
          <span class="inline-block mt-3 text-xs font-bold uppercase underline">Explore More →</span>
        </div>
        <div class="w-24 h-24 bg-[var(--bg-surface)] border-2 border-[var(--border-main)] p-1 flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&auto=format&fit=crop&q=80"
            alt="Laptop"
            class="w-full h-full object-contain group-hover:scale-105 transition-transform"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface SlideItem {
  id: number;
  title: string;
  image_url: string;
  link_url: string;
  order_num: number;
}

const props = defineProps<{
  slides: SlideItem[];
}>();

const currentIndex = ref(0);
let autoplayTimer: any = null;

const nextSlide = () => {
  if (props.slides.length > 0) {
    currentIndex.value = (currentIndex.value + 1) % props.slides.length;
  }
};

const prevSlide = () => {
  if (props.slides.length > 0) {
    currentIndex.value =
      (currentIndex.value - 1 + props.slides.length) % props.slides.length;
  }
};

const navigateSlide = (url: string) => {
  if (url) {
    navigateTo(url);
  }
};

onMounted(() => {
  autoplayTimer = setInterval(nextSlide, 5000);
});

onUnmounted(() => {
  if (autoplayTimer) clearInterval(autoplayTimer);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.35s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
