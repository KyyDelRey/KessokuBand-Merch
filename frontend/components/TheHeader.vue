<template>
  <header
    class="sticky top-0 z-50 bg-[#F4F3EE] border-b-[3px] border-[#0F0F0F]"
  >
    <!-- Top Marquee Banner (Nijika Yellow) -->
    <div
      class="bg-[#FFE600] text-[#0F0F0F] border-b-[3px] border-[#0F0F0F] overflow-hidden py-1.5"
    >
      <div
        class="animate-marquee items-center gap-10 text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap"
      >
        <span
          >★ KESSOKU BAND LIVE AT STARRY SHIMOKITAZAWA ★ OFFICIAL MERCH DROP
          VOL. 01 ★ FREE CABLE-TIE WRISTBAND ON EVERY ORDER ★</span
        >
        <span
          >★ KESSOKU BAND LIVE AT STARRY SHIMOKITAZAWA ★ OFFICIAL MERCH DROP
          VOL. 01 ★ FREE CABLE-TIE WRISTBAND ON EVERY ORDER ★</span
        >
      </div>
    </div>

    <!-- Main Header -->
    <div class="bg-white py-3">
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4"
      >
        <!-- Brand Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 flex-shrink-0 group">
          <div
            class="px-2.5 py-1.5 bg-[#FF5D8F] border-[3px] border-[#0F0F0F] shadow-[4px_4px_0px_#0F0F0F] group-hover:bg-[#FFE600] transition-colors"
          >
            <span
              class="font-display text-lg sm:text-xl tracking-tight text-[#0F0F0F] uppercase block leading-none"
            >
              KESSOKU//MERCH
            </span>
          </div>
          <span
            class="font-mono text-[10px] uppercase tracking-widest text-[#0F0F0F] font-bold hidden xl:block"
          >
            STARRY SHIMOKITAZAWA
          </span>
        </NuxtLink>

        <!-- Search Bar (Desktop) -->
        <div class="flex-1 max-w-xl hidden md:block">
          <form
            @submit.prevent="handleSearch"
            class="flex items-stretch border-[3px] border-[#0F0F0F] bg-white shadow-[4px_4px_0px_#0F0F0F]"
          >
            <div
              class="relative flex-shrink-0 bg-[#F4F3EE] border-r-[3px] border-[#0F0F0F]"
            >
              <select
                v-model="selectedCategory"
                aria-label="Filter kategori merch"
                class="bg-transparent text-[#0F0F0F] text-xs py-2.5 pl-3 pr-8 font-bold uppercase focus:outline-none cursor-pointer appearance-none max-w-[165px] truncate"
              >
                <option value="">ALL MERCH</option>
                <option
                  v-for="cat in categories"
                  :key="cat.id"
                  :value="String(cat.id)"
                >
                  {{ cat.name }}
                </option>
              </select>
              <ChevronDown
                class="w-3.5 h-3.5 text-[#0F0F0F] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
              />
            </div>

            <div class="relative flex-1 flex items-center">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search tees, vinyl LP, picks, STARRY posters..."
                class="w-full px-3.5 py-2 text-xs font-medium text-[#0F0F0F] placeholder:text-neutral-400 focus:outline-none bg-white"
              />
              <button
                v-if="searchQuery"
                type="button"
                @click="searchQuery = ''"
                aria-label="Clear search"
                class="p-1 mr-1 text-[#0F0F0F] hover:bg-[#F4F3EE]"
              >
                <X class="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="submit"
              class="bg-[#FFE600] hover:bg-[#38BDF8] text-[#0F0F0F] border-l-[3px] border-[#0F0F0F] px-5 py-2 transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <Search class="w-4 h-4 stroke-[2.5]" />
              <span class="hidden lg:inline">FIND</span>
            </button>
          </form>
        </div>

        <!-- Utility Actions -->
        <div class="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
          <!-- Orders -->
          <NuxtLink
            to="/orders"
            class="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 bg-white border-[3px] border-[#0F0F0F] shadow-[3px_3px_0px_#0F0F0F] hover:bg-[#38BDF8] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <PackageCheck class="w-4 h-4" />
            <span>Orders</span>
          </NuxtLink>

          <!-- Wishlist -->
          <NuxtLink
            to="/wishlist"
            aria-label="Wishlist"
            class="relative w-10 h-10 bg-white border-[3px] border-[#0F0F0F] shadow-[3px_3px_0px_#0F0F0F] hover:bg-[#FF5D8F] flex items-center justify-center transition-colors"
          >
            <Heart class="w-4 h-4 stroke-[2.5]" />
            <span
              v-if="wishlistStore.totalCount > 0"
              class="absolute -top-2 -right-2 bg-[#FF5D8F] text-[#0F0F0F] border-2 border-[#0F0F0F] font-mono text-[10px] font-bold px-1.5 leading-tight"
            >
              {{ wishlistStore.totalCount }}
            </span>
          </NuxtLink>

          <!-- Bag -->
          <NuxtLink
            to="/cart"
            aria-label="Shopping Bag"
            class="relative flex items-center gap-2 px-3 h-10 bg-[#FFE600] border-[3px] border-[#0F0F0F] shadow-[3px_3px_0px_#0F0F0F] hover:bg-[#FFD000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all font-bold text-xs uppercase"
          >
            <ShoppingBag class="w-4 h-4 stroke-[2.5]" />
            <span class="hidden sm:inline">BAG</span>
            <span
              class="font-mono bg-[#0F0F0F] text-[#FFE600] px-1.5 py-0.5 text-[11px] leading-none"
            >
              {{ cartStore.totalCount }}
            </span>
          </NuxtLink>

          <!-- Account Dropdown -->
          <div class="relative">
            <button
              type="button"
              @click="accountMenuOpen = !accountMenuOpen"
              class="flex items-center gap-2 px-2.5 h-10 bg-white border-[3px] border-[#0F0F0F] shadow-[3px_3px_0px_#0F0F0F] hover:bg-[#38BDF8] transition-colors text-xs font-bold uppercase"
            >
              <div
                class="w-6 h-6 bg-[#0F0F0F] text-[#FF5D8F] flex items-center justify-center font-mono text-xs font-bold"
              >
                <template
                  v-if="authStore.isAuthenticated && authStore.user?.name"
                >
                  {{ authStore.user.name.charAt(0).toUpperCase() }}
                </template>
                <User v-else class="w-3.5 h-3.5" />
              </div>
              <span class="hidden lg:inline max-w-[96px] truncate">
                {{
                  authStore.isAuthenticated ? authStore.user?.name : "SIGN IN"
                }}
              </span>
              <ChevronDown class="w-3.5 h-3.5" />
            </button>

            <div
              v-if="accountMenuOpen"
              class="absolute right-0 mt-2 w-60 bg-white border-[3px] border-[#0F0F0F] shadow-[5px_5px_0px_#0F0F0F] z-50 text-xs"
            >
              <template v-if="authStore.isAuthenticated">
                <div
                  class="px-4 py-3 bg-[#FF5D8F] border-b-[3px] border-[#0F0F0F]"
                >
                  <p class="font-bold text-[#0F0F0F] truncate uppercase">
                    {{ authStore.user?.name }}
                  </p>
                  <p class="font-mono text-[11px] text-[#0F0F0F]/85 truncate">
                    {{ authStore.user?.email }}
                  </p>
                </div>
                <NuxtLink
                  to="/profile"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#38BDF8]/30 font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
                >
                  <User class="w-4 h-4" />
                  <span>Crew Profile</span>
                </NuxtLink>
                <NuxtLink
                  to="/orders"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#38BDF8]/30 font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
                >
                  <Package class="w-4 h-4" />
                  <span>My Orders &amp; Tracking</span>
                </NuxtLink>
                <NuxtLink
                  to="/wishlist"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#FF5D8F]/20 font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
                >
                  <Heart class="w-4 h-4" />
                  <span>Saved Wishlist ({{ wishlistStore.totalCount }})</span>
                </NuxtLink>
                <NuxtLink
                  v-if="authStore.isAdmin"
                  to="/admin"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 bg-[#38BDF8]/20 hover:bg-[#38BDF8] font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
                >
                  <LayoutDashboard class="w-4 h-4" />
                  <span>STARRY Admin Portal</span>
                </NuxtLink>
                <button
                  type="button"
                  @click="handleLogout"
                  class="w-full flex items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#FF4D4D] font-bold text-[#0F0F0F] transition-colors"
                >
                  <LogOut class="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </template>

              <template v-else>
                <div class="p-3 space-y-2">
                  <NuxtLink
                    to="/login"
                    @click="accountMenuOpen = false"
                    class="nb-btn-yellow w-full py-2 text-center block text-xs"
                  >
                    Sign In
                  </NuxtLink>
                  <NuxtLink
                    to="/register"
                    @click="accountMenuOpen = false"
                    class="nb-btn-white w-full py-2 text-center block text-xs"
                  >
                    Join Fan Club
                  </NuxtLink>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Search Bar -->
      <div class="mt-3 px-4 md:hidden">
        <form
          @submit.prevent="handleSearch"
          class="flex items-stretch border-[3px] border-[#0F0F0F] bg-white shadow-[3px_3px_0px_#0F0F0F]"
        >
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search Kessoku Band merch..."
            class="flex-1 px-3 py-2 text-xs font-medium text-[#0F0F0F] focus:outline-none"
          />
          <button
            type="submit"
            class="bg-[#FFE600] text-[#0F0F0F] border-l-[3px] border-[#0F0F0F] px-4 py-2 font-bold text-xs uppercase"
          >
            FIND
          </button>
        </form>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  Package,
  PackageCheck,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-vue-next";
import { useAuthStore } from "~/stores/auth";
import { useCartStore } from "~/stores/cart";
import { useWishlistStore } from "~/stores/wishlist";
import { useApi } from "~/composables/useApi";

const authStore = useAuthStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const api = useApi();

const searchQuery = ref("");
const selectedCategory = ref("");
const categories = ref<Array<{ id: number; name: string }>>([]);
const accountMenuOpen = ref(false);

onMounted(async () => {
  try {
    const res: any = await api.get("/categories");
    if (res?.data) {
      categories.value = res.data;
    }
  } catch (err) {
    console.error("Failed to fetch categories in header", err);
  }
});

const handleSearch = () => {
  const query: Record<string, string> = {};
  if (searchQuery.value.trim()) query.q = searchQuery.value.trim();
  if (selectedCategory.value) query.category_id = selectedCategory.value;
  navigateTo({ path: "/products", query });
};

const handleLogout = () => {
  accountMenuOpen.value = false;
  cartStore.clearCart();
  authStore.logout();
};
</script>
