<template>
  <header
    class="sticky top-0 z-50 border-b-[3px]"
    style="background-color: var(--bg-canvas); border-color: var(--border-main);"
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
    <div class="py-3" style="background-color: var(--bg-surface);">
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4"
      >
        <!-- Brand Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 flex-shrink-0 group">
          <div
            class="px-2.5 py-1.5 bg-[#FF5D8F] border-[3px] group-hover:bg-[#FFE600] transition-colors"
            style="border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn);"
          >
            <span
              class="font-display text-lg sm:text-xl tracking-tight uppercase block leading-none"
              style="color: #0D0D11;"
            >
              KESSOKU//MERCH
            </span>
          </div>
          <span
            class="font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block"
            style="color: var(--text-main);"
          >
            STARRY SHIMOKITAZAWA
          </span>
        </NuxtLink>

        <!-- Search Bar (Desktop) -->
        <div class="flex-1 max-w-xl hidden md:block">
          <form
            @submit.prevent="handleSearch"
            class="flex items-stretch border-[3px] shadow-[4px_4px_0px_var(--shadow-btn)]"
            style="border-color: var(--border-main); background-color: var(--bg-surface);"
          >
            <div
              class="relative flex-shrink-0 border-r-[3px]"
              style="background-color: var(--bg-muted); border-color: var(--border-main);"
            >
              <select
                v-model="selectedCategory"
                aria-label="Filter kategori merch"
                class="bg-transparent text-xs py-2.5 pl-3 pr-8 font-bold uppercase focus:outline-none cursor-pointer appearance-none max-w-[165px] truncate"
                style="color: var(--text-main);"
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
                class="w-3.5 h-3.5 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                style="color: var(--text-main);"
              />
            </div>

            <div class="relative flex-1 flex items-center">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search tees, vinyl LP, picks, STARRY posters..."
                class="w-full px-3.5 py-2 text-xs font-medium focus:outline-none"
                style="color: var(--text-main); background-color: var(--bg-surface);"
              />
              <button
                v-if="searchQuery"
                type="button"
                @click="searchQuery = ''"
                aria-label="Clear search"
                class="p-1 mr-1"
                style="color: var(--text-main);"
              >
                <X class="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="submit"
              class="bg-[#FFE600] hover:bg-[#38BDF8] border-l-[3px] px-5 py-2 transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer"
              style="color: #0D0D11; border-color: var(--border-main);"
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
            class="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 border-[3px] text-xs font-bold uppercase tracking-wider transition-colors"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
          >
            <PackageCheck class="w-4 h-4" />
            <span>Orders</span>
          </NuxtLink>

          <!-- Wishlist -->
          <NuxtLink
            to="/wishlist"
            aria-label="Wishlist"
            class="relative w-10 h-10 border-[3px] flex items-center justify-center transition-colors"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
          >
            <Heart class="w-4 h-4 stroke-[2.5]" />
            <span
              v-if="wishlistStore.totalCount > 0"
              class="absolute -top-2 -right-2 bg-[#FF5D8F] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight"
              style="color: #0D0D11; border-color: var(--border-main);"
            >
              {{ wishlistStore.totalCount }}
            </span>
          </NuxtLink>

          <!-- Bag -->
          <NuxtLink
            to="/cart"
            aria-label="Shopping Bag"
            class="relative flex items-center gap-2 px-3 h-10 bg-[#FFE600] border-[3px] hover:bg-[#FFD000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all font-bold text-xs uppercase"
            style="color: #0D0D11; border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
          >
            <ShoppingBag class="w-4 h-4 stroke-[2.5]" />
            <span class="hidden sm:inline">BAG</span>
            <span
              class="font-mono px-1.5 py-0.5 text-[11px] leading-none"
              style="background-color: #0D0D11; color: #FFE600;"
            >
              {{ cartStore.totalCount }}
            </span>
          </NuxtLink>

          <!-- Theme Toggle -->
          <ThemeToggle />

          <!-- Account Dropdown -->
          <div class="relative">
            <button
              type="button"
              @click="accountMenuOpen = !accountMenuOpen"
              class="flex items-center gap-2 px-2.5 h-10 border-[3px] transition-colors text-xs font-bold uppercase"
              style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
            >
              <div
                class="w-6 h-6 flex items-center justify-center font-mono text-xs font-bold"
                style="background-color: #0D0D11; color: #FF5D8F;"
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
              class="absolute right-0 mt-2 w-60 border-[3px] z-50 text-xs"
              style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 5px 5px 0px var(--shadow-btn);"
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
                  class="w-full flex items-center gap-2.5 px-4 py-2.5 text-left font-bold text-[#FF4D4D] hover:bg-[#FF4D4D] hover:text-[#0D0D11] transition-colors"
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
          class="flex items-stretch border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]"
          style="border-color: var(--border-main); background-color: var(--bg-surface);"
        >
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search Kessoku Band merch..."
            class="flex-1 px-3 py-2 text-xs font-medium focus:outline-none"
            style="color: var(--text-main); background-color: var(--bg-surface);"
          />
          <button
            type="submit"
            class="bg-[#FFE600] border-l-[3px] px-4 py-2 font-bold text-xs uppercase"
            style="color: #0D0D11; border-color: var(--border-main);"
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
import ThemeToggle from "~/components/ThemeToggle.vue";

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
