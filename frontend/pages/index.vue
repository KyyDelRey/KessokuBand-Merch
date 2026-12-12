<template>
  <div class="pb-16 space-y-10">
    <!-- 1. Split Editorial Hero: Kessoku Band Debut Album & STARRY Live Merch -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <!-- Left Hero Panel (Bocchi Pink) -->
        <div
          class="lg:col-span-7 nb-card bg-[#FF5D8F] p-4 sm:p-10 flex flex-col justify-between relative overflow-hidden"
          style="color: #0D0D11;"
        >
          <div class="space-y-4 z-10">
            <div class="flex flex-wrap items-center gap-2">
              <span class="nb-sticker bg-[#FFE600] -rotate-1" style="color: #0D0D11;">
                OFFICIAL BAND MERCH
              </span>
              <span class="nb-sticker" style="background-color: var(--bg-surface); color: var(--text-main);">
                SHIMOKITAZAWA STARRY
              </span>
            </div>

            <h1
              class="font-display text-3xl sm:text-5xl xl:text-6xl uppercase tracking-tight leading-[0.95] [overflow-wrap:anywhere]"
              style="color: #0D0D11;"
            >
              KESSOKU//<wbr />BAND
              <span
                class="block border-[3px] px-2 sm:px-3 py-1 mt-2 w-fit max-w-full"
                style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn);"
              >
                LIVE DROP VOL. 01
              </span>
            </h1>

            <p
              class="text-sm sm:text-base font-bold max-w-xl leading-relaxed border-[3px] p-4"
              style="color: var(--text-main); background-color: var(--bg-surface); border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn);"
            >
              Debut album vinyl pressings, heavyweight STARRY stagewear, and
              signature member guitar picks straight from Shimokitazawa's
              basement live house.
            </p>
          </div>

          <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-6 z-10">
            <a
              href="#band-merch-catalog"
              class="nb-btn-yellow w-full sm:w-auto px-4 sm:px-7 py-3.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2"
            >
              <span>SHOP THE DROP</span>
              <span>↓</span>
            </a>
            <NuxtLink
              to="/products"
              class="nb-btn-white w-full sm:w-auto px-4 sm:px-7 py-3.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2"
            >
              <span>FULL CATALOG</span>
              <span>→</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Right Column: STARRY Live Teaser Monitor (Ryo Cyan Accent) -->
        <div
          class="lg:col-span-5 nb-card bg-[#38BDF8] text-[#0D0D11] p-4 pt-6 sm:p-6 flex flex-col justify-between gap-4 relative"
        >
          <span
            class="nb-sticker bg-[#FFE600] text-[#0F0F0F] rotate-3 absolute -top-3 right-4 sm:right-6 z-10"
          >
            ★ STARRY LIVE TEASER
          </span>

          <h2 class="font-display text-base sm:text-lg uppercase leading-tight">
            STARRY Live Teaser Monitor
          </h2>

          <div
            class="aspect-video w-full bg-[#0D0D11] border-[3px] border-[#0F0F0F] overflow-hidden relative"
          >
            <video
              ref="teaserVideo"
              src="/videos/kessoku-teaser.mp4"
              autoplay
              :muted="isMuted"
              loop
              playsinline
              aria-label="Kessoku Band live teaser"
              class="w-full h-full object-cover"
            />

            <div class="absolute inset-x-2 bottom-2 flex items-end justify-between gap-2">
              <span
                class="min-w-0 bg-[#0D0D11]/90 text-[#F4F3EE] px-1.5 py-1 font-mono text-[8px] sm:text-[10px] leading-relaxed"
              >
                VISUAL EDIT // @ORIELOO
              </span>
              <button
                type="button"
                class="nb-btn-yellow shrink-0 px-3 py-1.5 text-xs"
                aria-label="Teaser sound"
                :aria-pressed="!isMuted"
                @click="toggleTeaserSound"
              >
                {{ isMuted ? "🔇 MUTED" : "🔊 SOUND ON" }}
              </button>
            </div>
          </div>

          <div
            class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-[3px] border-[#0F0F0F]"
          >
            <div class="min-w-0">
              <span class="font-mono text-[10px] font-bold uppercase block">HEADLINER PIECE</span>
              <h3 class="font-display text-xl uppercase">DROP VOL. 01</h3>
            </div>
            <NuxtLink
              to="/products"
              class="nb-btn-yellow w-full sm:w-auto px-4 py-3 text-xs inline-flex items-center justify-center"
            >
              SHOP THE DROP →
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Band Member Color Strip -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 [&>.nb-card]:text-[#0D0D11]">
        <div class="nb-card bg-[#FF5D8F] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold uppercase block"
              >LEAD GUITAR</span
            >
            <strong class="font-display text-sm uppercase">HITORI GOTOH</strong>
          </div>
          <span class="nb-sticker" style="background-color: var(--bg-surface); color: var(--text-main);">PINK</span>
        </div>
        <div class="nb-card bg-[#FFE600] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold uppercase block"
              >DRUMS / LEADER</span
            >
            <strong class="font-display text-sm uppercase"
              >NIJIKA IJICHI</strong
            >
          </div>
          <span class="nb-sticker" style="background-color: var(--bg-surface); color: var(--text-main);">YELLOW</span>
        </div>
        <div class="nb-card bg-[#38BDF8] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold uppercase block"
              >BASS GUITAR</span
            >
            <strong class="font-display text-sm uppercase">RYO YAMADA</strong>
          </div>
          <span class="nb-sticker" style="background-color: var(--bg-surface); color: var(--text-main);">CYAN</span>
        </div>
        <div class="nb-card bg-[#FF4D4D] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold uppercase block"
              >VOCALS / GUITAR</span
            >
            <strong class="font-display text-sm uppercase">IKUYO KITA</strong>
          </div>
          <span class="nb-sticker" style="background-color: var(--bg-surface); color: var(--text-main);">RED</span>
        </div>
      </div>
    </section>

    <!-- 3. BAND MERCH CATALOG with Live Category Filters -->
    <section
      id="band-merch-catalog"
      class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"
    >
      <div class="nb-card p-3 sm:p-8">
        <div
          class="flex flex-col md:flex-row md:items-center justify-between pb-5 mb-6 border-b-[3px] gap-4"
          style="border-color: var(--border-main);"
        >
          <div class="flex min-w-0 items-center gap-3">
            <span
              class="w-4 h-8 shrink-0 bg-[#FF5D8F] border-2 inline-block"
              style="border-color: var(--border-main);"
            ></span>
            <div>
              <h2
                class="font-display text-xl sm:text-2xl uppercase tracking-tight"
              >
                BAND MERCH CATALOG
              </h2>
              <p class="font-mono text-[11px] font-bold" style="color: var(--text-muted);">
                APPAREL // VINYL // PICKS // STARRY POSTERS
              </p>
            </div>
          </div>

          <!-- Category Filter Buttons -->
          <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
            <button
              type="button"
              @click="activeCategoryId = null"
              :class="[
                'min-h-11 md:min-h-0 px-3.5 py-2 border-2 uppercase transition-all',
                activeCategoryId === null
                  ? 'bg-[#38BDF8] text-[#0D0D11] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[#FFE600] hover:text-[#0D0D11]',
              ]"
              style="border-color: var(--border-main);"
            >
              All Drops
            </button>
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              @click="activeCategoryId = cat.id"
              :class="[
                'min-h-11 md:min-h-0 px-3.5 py-2 border-2 uppercase transition-all',
                activeCategoryId === cat.id
                  ? 'bg-[#38BDF8] text-[#0D0D11] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[#FFE600] hover:text-[#0D0D11]',
              ]"
              style="border-color: var(--border-main);"
            >
              {{ cat.name }}
            </button>
          </div>
        </div>

        <!-- Product Grid -->
        <div
          v-if="loading"
          class="py-16 text-center font-mono text-xs font-bold uppercase"
        >
          Loading Kessoku Band merch drops...
        </div>

        <div
          v-else-if="filteredProducts.length > 0"
          class="merch-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5"
        >
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <div
          v-else
          class="py-14 text-center font-mono text-xs font-bold"
          style="color: var(--text-muted);"
        >
          No merch items found in this category yet.
        </div>

        <div
          class="text-center mt-8 pt-6 border-t-[3px] border-dashed"
          style="border-color: var(--border-soft);"
        >
          <NuxtLink
            to="/products"
            class="nb-btn-yellow inline-block w-full sm:w-auto px-3 sm:px-8 py-3 text-xs"
          >
            OPEN FULL MERCH ARCHIVE →
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useApi } from "~/composables/useApi";
import type { ProductItem } from "~/components/ProductCard.vue";
import type { CategoryItem } from "~/components/CategoryGrid.vue";

const api = useApi();
const teaserVideo = ref<HTMLVideoElement | null>(null);
const isMuted = ref(true);

const toggleTeaserSound = () => {
  if (!teaserVideo.value) return;
  isMuted.value = !isMuted.value;
  teaserVideo.value.muted = isMuted.value;
};

const products = ref<ProductItem[]>([]);
const categories = ref<CategoryItem[]>([]);
const activeCategoryId = ref<number | null>(null);
const loading = ref(true);

onMounted(async () => {
  try {
    const [prodRes, catRes]: any = await Promise.all([
      api.get("/products?limit=24"),
      api.get("/categories"),
    ]);

    if (prodRes?.data) products.value = prodRes.data;
    if (catRes?.data) categories.value = catRes.data;
  } catch (err) {
    console.error("Error fetching Kessoku Band catalog", err);
  } finally {
    loading.value = false;
  }
});

const filteredProducts = computed(() => {
  if (activeCategoryId.value === null) {
    return products.value;
  }
  return products.value.filter((p) => p.category_id === activeCategoryId.value);
});
</script>
