<template>
  <div class="pb-16 space-y-10">
    <!-- 1. Split Editorial Hero: Kessoku Band Debut Album & STARRY Live Merch -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <!-- Left Hero Panel (Bocchi Pink) -->
        <div
          class="lg:col-span-7 nb-card bg-[#FF5D8F] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"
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
              class="font-display text-3xl sm:text-5xl xl:text-6xl uppercase tracking-tight leading-[0.95]"
              style="color: #0D0D11;"
            >
              KESSOKU//BAND
              <span
                class="block border-[3px] px-3 py-1 mt-2 w-fit"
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

          <div class="flex flex-wrap items-center gap-4 pt-6 z-10">
            <a
              href="#band-merch-catalog"
              class="nb-btn-yellow px-7 py-3.5 text-xs sm:text-sm inline-flex items-center gap-2"
            >
              <span>SHOP THE DROP</span>
              <span>↓</span>
            </a>
            <NuxtLink
              to="/products"
              class="nb-btn-white px-7 py-3.5 text-xs sm:text-sm inline-flex items-center gap-2"
            >
              <span>FULL CATALOG</span>
              <span>→</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Right Column: Headliner Piece Card (Ryo Cyan Accent) -->
        <div
          class="lg:col-span-5 nb-card bg-[#38BDF8] p-6 flex flex-col justify-between"
        >
          <div
            class="flex items-center justify-between gap-2 pb-3 border-b-[3px]"
            style="border-color: var(--border-main);"
          >
            <span class="nb-sticker bg-[#FFE600] text-[#0F0F0F]">
              HEADLINER PIECE
            </span>
            <span
              v-if="headlinerProduct"
              class="font-mono text-xs font-bold bg-[#0F0F0F] text-[#FFE600] px-2.5 py-0.5"
            >
              SKU: KB-{{ String(headlinerProduct.id).padStart(3, "0") }}
            </span>
          </div>

          <div
            v-if="headlinerProduct"
            @click="navigateTo(`/products/${headlinerProduct.id}`)"
            class="my-4 border-[3px] p-4 cursor-pointer group flex-1 flex flex-col justify-between"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn);"
          >
            <div
              class="aspect-[4/3] w-full border-2 overflow-hidden mb-3"
              style="background-color: var(--bg-muted); border-color: var(--border-main);"
            >
              <img
                :src="headlinerProduct.image_url"
                :alt="headlinerProduct.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div>
              <span
                class="font-mono text-[10px] font-bold uppercase bg-[#FF5D8F] border border-[#0F0F0F] px-1.5 py-0.5"
              >
                {{ headlinerProduct.category?.name || "LIMITED DROP" }}
              </span>
              <h2
                class="font-display text-lg uppercase leading-tight mt-2 group-hover:underline"
              >
                {{ headlinerProduct.name }}
              </h2>
            </div>
          </div>

          <div
            v-if="headlinerProduct"
            class="flex items-center justify-between gap-3 pt-1"
          >
            <div>
              <span class="font-mono text-[10px] font-bold uppercase block"
                >DROP PRICE</span
              >
              <span class="font-mono text-2xl font-bold" style="color: var(--text-main);">
                {{
                  formatRupiah(
                    headlinerProduct.discount_price > 0
                      ? headlinerProduct.discount_price
                      : headlinerProduct.price,
                  )
                }}
              </span>
            </div>
            <button
              type="button"
              @click="copHeadliner"
              class="nb-btn-yellow px-6 py-3 text-xs"
            >
              COP NOW →
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Band Member Color Strip -->
    <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="nb-card bg-[#FF5D8F] p-4 flex items-center justify-between">
          <div>
            <span class="font-mono text-[10px] font-bold uppercase block"
              >LEAD GUITAR</span
            >
            <strong class="font-display text-sm uppercase">HITORI GOTOH</strong>
          </div>
          <span class="nb-sticker" style="background-color: var(--bg-surface); color: var(--text-main);">PINK</span>
        </div>
        <div class="nb-card bg-[#FFE600] p-4 flex items-center justify-between">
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
        <div class="nb-card bg-[#38BDF8] p-4 flex items-center justify-between">
          <div>
            <span class="font-mono text-[10px] font-bold uppercase block"
              >BASS GUITAR</span
            >
            <strong class="font-display text-sm uppercase">RYO YAMADA</strong>
          </div>
          <span class="nb-sticker" style="background-color: var(--bg-surface); color: var(--text-main);">CYAN</span>
        </div>
        <div class="nb-card bg-[#FF4D4D] p-4 flex items-center justify-between">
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
      <div class="nb-card p-6 sm:p-8">
        <div
          class="flex flex-col md:flex-row md:items-center justify-between pb-5 mb-6 border-b-[3px] gap-4"
          style="border-color: var(--border-main);"
        >
          <div class="flex items-center gap-3">
            <span
              class="w-4 h-8 bg-[#FF5D8F] border-2 inline-block"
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
                'px-3.5 py-2 border-2 uppercase transition-all',
                activeCategoryId === null
                  ? 'bg-[#38BDF8] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'hover:bg-[#FFE600]',
              ]"
              :style="activeCategoryId === null ? 'color: #0D0D11; border-color: var(--border-main);' : 'color: var(--text-main); background-color: var(--bg-muted); border-color: var(--border-main);'"
            >
              All Drops
            </button>
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              @click="activeCategoryId = cat.id"
              :class="[
                'px-3.5 py-2 border-2 uppercase transition-all',
                activeCategoryId === cat.id
                  ? 'bg-[#38BDF8] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'hover:bg-[#FFE600]',
              ]"
              :style="activeCategoryId === cat.id ? 'color: #0D0D11; border-color: var(--border-main);' : 'color: var(--text-main); background-color: var(--bg-muted); border-color: var(--border-main);'"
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
          class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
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
            class="nb-btn-yellow inline-block px-8 py-3 text-xs"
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
import { useFormat } from "~/composables/useFormat";
import { useCartStore } from "~/stores/cart";
import { useAuthStore } from "~/stores/auth";
import { useToast } from "~/composables/useToast";
import type { ProductItem } from "~/components/ProductCard.vue";
import type { CategoryItem } from "~/components/CategoryGrid.vue";

const api = useApi();
const { formatRupiah } = useFormat();
const cartStore = useCartStore();
const authStore = useAuthStore();
const { showToast } = useToast();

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

const headlinerProduct = computed(() => {
  return (
    products.value.find((p) => p.stock > 0 && p.is_flash_sale) ||
    products.value[0] ||
    null
  );
});

const filteredProducts = computed(() => {
  if (activeCategoryId.value === null) {
    return products.value;
  }
  return products.value.filter((p) => p.category_id === activeCategoryId.value);
});

const copHeadliner = async () => {
  if (!headlinerProduct.value) return;
  if (!authStore.isAuthenticated) {
    showToast("Sign in dulu buat cop merch ini!", "warning");
    navigateTo("/login");
    return;
  }

  const res = await cartStore.addToCart(headlinerProduct.value.id, 1);
  if (res.success) {
    showToast(`${headlinerProduct.value.name} masuk ke bag!`, "success");
  } else {
    showToast(res.message || "Gagal menambahkan merch ke bag", "error");
  }
};
</script>
