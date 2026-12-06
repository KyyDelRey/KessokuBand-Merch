<template>
  <div
    class="nb-card-hover flex flex-col justify-between overflow-hidden cursor-pointer group p-3.5 relative"
    @click="navigateTo(`/products/${product.id}`)"
  >
    <!-- Top Row Badges -->
    <div class="flex items-center justify-between gap-2 mb-2.5 z-10">
      <span
        v-if="isOutOfStock"
        class="nb-sticker bg-[#FF4D4D] text-[#0F0F0F] -rotate-2"
      >
        SOLD OUT
      </span>
      <span
        v-else-if="discountPercent > 0"
        class="nb-sticker bg-[#FF4D4D] text-[#0F0F0F] -rotate-2"
      >
        -{{ discountPercent }}%
      </span>
      <span v-else class="nb-sticker bg-[#FF5D8F] text-[#0F0F0F] -rotate-1">
        LIMITED DROP
      </span>

      <!-- Wishlist Button -->
      <button
        type="button"
        @click.stop="toggleWishlist"
        class="w-8 h-8 flex items-center justify-center border-2 border-[#0F0F0F] shadow-[2px_2px_0px_#0F0F0F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        :class="
          isWishlisted
            ? 'bg-[#FF5D8F] text-[#0F0F0F]'
            : 'bg-white text-[#0F0F0F] hover:bg-[#FFE600]'
        "
        :title="isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'"
        :aria-label="isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'"
      >
        <svg
          class="w-4 h-4"
          :class="isWishlisted ? 'fill-[#0F0F0F]' : 'fill-none stroke-current'"
          viewBox="0 0 24 24"
          stroke-width="2.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
    </div>

    <!-- Product Image Frame (4:5 ratio) -->
    <div
      class="relative w-full aspect-[4/5] bg-[#F4F3EE] border-[3px] border-[#0F0F0F] overflow-hidden flex items-center justify-center mb-3"
    >
      <img
        :src="product.image_url"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        :class="{ 'grayscale opacity-70': isOutOfStock }"
        loading="lazy"
        @error="
          (e: any) =>
            (e.target.src =
              'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&auto=format&fit=crop&q=80')
        "
      />

      <!-- Low Stock Badge (Kita Red) -->
      <span
        v-if="!isOutOfStock && product.stock <= 10"
        class="absolute bottom-2 left-2 bg-[#FF4D4D] text-[#0F0F0F] border-2 border-[#0F0F0F] font-mono text-[10px] font-bold px-2 py-0.5 uppercase"
      >
        LOW STOCK: {{ product.stock }}
      </span>
    </div>

    <!-- Product Details -->
    <div class="flex-1 flex flex-col justify-between">
      <div>
        <div
          class="inline-block bg-[#38BDF8] border-2 border-[#0F0F0F] text-[#0F0F0F] font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 mb-1.5"
        >
          {{ product.category?.name || "MERCH" }}
        </div>
        <h3
          class="text-sm font-bold text-[#0F0F0F] line-clamp-2 leading-snug group-hover:underline decoration-2 underline-offset-2"
        >
          {{ product.name }}
        </h3>
      </div>

      <!-- SKU, Price & CTA -->
      <div class="mt-3 pt-2.5 border-t-2 border-dashed border-[#0F0F0F]/30">
        <div
          class="flex items-center justify-between mb-1.5 font-mono text-[10px] text-neutral-600 font-bold"
        >
          <span>SKU: KB-{{ String(product.id).padStart(3, "0") }}</span>
          <span>{{ product.sold_count || 0 }} SOLD</span>
        </div>

        <!-- Prices -->
        <div class="flex items-baseline gap-2 flex-wrap">
          <span class="font-mono text-base font-bold text-[#0F0F0F]">
            {{ formatRupiah(currentPrice) }}
          </span>
          <span
            v-if="
              product.discount_price > 0 &&
              product.price > product.discount_price
            "
            class="font-mono text-[11px] text-neutral-500 line-through"
          >
            {{ formatRupiah(product.price) }}
          </span>
        </div>

        <!-- + BAG Action Button (Nijika Yellow) -->
        <button
          type="button"
          @click.stop="quickAddToCart"
          :disabled="isOutOfStock"
          class="w-full mt-3 py-2 px-3 text-xs flex items-center justify-center gap-1.5"
          :class="
            isOutOfStock
              ? 'bg-neutral-200 text-neutral-500 border-[3px] border-[#0F0F0F] font-bold uppercase cursor-not-allowed'
              : 'nb-btn-yellow hover:bg-[#FF5D8F]'
          "
        >
          <span>{{ isOutOfStock ? "SOLD OUT" : "+ BAG" }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFormat } from "~/composables/useFormat";
import { useCartStore } from "~/stores/cart";
import { useAuthStore } from "~/stores/auth";
import { useWishlistStore } from "~/stores/wishlist";
import { useToast } from "~/composables/useToast";

export interface ProductItem {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price: number;
  stock: number;
  image_url: string;
  sold_count: number;
  rating: number;
  is_flash_sale: boolean;
  category?: {
    id: number;
    name: string;
  };
}

const props = defineProps<{
  product: ProductItem;
}>();

const { formatRupiah, calcDiscountPercent } = useFormat();
const cartStore = useCartStore();
const authStore = useAuthStore();
const wishlistStore = useWishlistStore();
const { showToast } = useToast();

const isWishlisted = computed(() => {
  return wishlistStore.isInWishlist(props.product.id);
});

const isOutOfStock = computed(() => {
  return props.product.stock <= 0;
});

const currentPrice = computed(() => {
  if (
    props.product.discount_price > 0 &&
    props.product.discount_price < props.product.price
  ) {
    return props.product.discount_price;
  }
  return props.product.price;
});

const discountPercent = computed(() => {
  return calcDiscountPercent(props.product.price, props.product.discount_price);
});

const quickAddToCart = async () => {
  if (isOutOfStock.value) return;

  if (!authStore.isAuthenticated) {
    showToast("Sign in dulu buat masukin merch ke bag!", "warning");
    navigateTo("/login");
    return;
  }

  const res = await cartStore.addToCart(props.product.id, 1);
  if (res.success) {
    showToast(`${props.product.name} masuk ke bag!`, "success");
  } else {
    showToast(res.message || "Gagal menambahkan merch ke bag", "error");
  }
};

const toggleWishlist = () => {
  wishlistStore.toggleWishlist(props.product);
};
</script>
