<template>
  <div class="space-y-6">
    <!-- 1. 4 KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      <!-- KPI 1: Total Revenue -->
      <div class="nb-card p-5 flex flex-col justify-between gap-3">
        <div class="flex items-start justify-between gap-2">
          <span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
            TOTAL REVENUE
          </span>
          <span class="bg-[#4ADE80] text-[#0D0D11] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5">
            +18.4%
          </span>
        </div>
        <div class="flex flex-wrap items-end justify-between gap-2">
          <div class="min-w-0">
            <h2 class="font-mono text-2xl font-bold tracking-tight [overflow-wrap:anywhere]">
              {{ formatRupiah(stats.total_revenue) }}
            </h2>
            <p class="font-mono text-[10px] text-[var(--text-muted)] mt-1">
              ACTIVE NON-CANCELLED
            </p>
          </div>
          <svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none">
            <polyline
              points="2,30 16,24 30,27 44,15 58,18 76,5"
              stroke="#4ADE80"
              stroke-width="3"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
          </svg>
        </div>
      </div>

      <!-- KPI 2: Total Orders -->
      <div class="nb-card p-5 flex flex-col justify-between gap-3">
        <div class="flex items-start justify-between gap-2">
          <span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
            TOTAL ORDERS
          </span>
          <span class="bg-[#FFE600] text-[#0D0D11] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5">
            LIVE
          </span>
        </div>
        <div class="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 class="font-mono text-3xl font-bold tracking-tight">
              {{ stats.total_transactions }}
            </h2>
            <p class="font-mono text-[10px] text-[var(--text-muted)] mt-1">
              CUSTOMER CHECKOUTS
            </p>
          </div>
          <svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none">
            <polyline
              points="2,28 18,20 34,22 50,12 64,14 76,6"
              stroke="#FFE600"
              stroke-width="3"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
          </svg>
        </div>
      </div>

      <!-- KPI 3: Merch Catalog -->
      <div class="nb-card p-5 flex flex-col justify-between gap-3">
        <div class="flex items-start justify-between gap-2">
          <span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
            MERCH CATALOG
          </span>
          <span class="bg-[#38BDF8] text-[#0D0D11] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5">
            ACTIVE
          </span>
        </div>
        <div class="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 class="font-mono text-3xl font-bold tracking-tight">
              {{ stats.total_products }}
            </h2>
            <p class="font-mono text-[10px] text-[var(--text-muted)] mt-1">
              {{ totalSoldCount }} UNITS SOLD
            </p>
          </div>
          <svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none">
            <polyline
              points="2,26 16,28 32,16 48,19 62,10 76,8"
              stroke="#38BDF8"
              stroke-width="3"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
          </svg>
        </div>
      </div>

      <!-- KPI 4: Registered Fans -->
      <div class="nb-card p-5 flex flex-col justify-between gap-3">
        <div class="flex items-start justify-between gap-2">
          <span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
            REGISTERED FANS
          </span>
          <span class="bg-[#FF5D8F] text-[#0D0D11] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5">
            CREW
          </span>
        </div>
        <div class="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 class="font-mono text-3xl font-bold tracking-tight">
              {{ stats.total_users }}
            </h2>
            <p class="font-mono text-[10px] text-[var(--text-muted)] mt-1">
              FAN CLUB MEMBERS
            </p>
          </div>
          <svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none">
            <polyline
              points="2,32 20,25 36,20 52,16 66,11 76,4"
              stroke="#FF5D8F"
              stroke-width="3"
              stroke-linecap="square"
              stroke-linejoin="miter"
            />
          </svg>
        </div>
      </div>
    </div>

    <!-- 2. Middle Charts (8 Left : 4 Right) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Revenue Trend Area Chart (8 Cols) -->
      <div class="lg:col-span-8 nb-card p-4 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]">
          <div>
            <h3 class="font-display text-base uppercase">REVENUE TREND</h3>
            <p class="font-mono text-[11px] text-[var(--text-muted)]">
              CURRENT PERIOD VS PREVIOUS DROP CYCLE
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-4 font-mono text-[10px] font-bold">
            <span class="flex items-center gap-1.5">
              <span class="w-3 h-3 bg-[#38BDF8] border border-[var(--border-main)] inline-block"></span>
              CURRENT
            </span>
            <span class="flex items-center gap-1.5">
              <span class="w-4 border-t-2 border-dashed border-[#FF5D8F] inline-block"></span>
              PREVIOUS
            </span>
          </div>
        </div>

        <div class="w-full min-w-0">
          <svg class="w-full h-auto lg:h-64" viewBox="0 0 640 220" fill="none" role="img" aria-label="Revenue trend for the current and previous periods">
            <!-- Horizontal Grid Lines -->
            <line x1="40" y1="30" x2="620" y2="30" stroke="var(--border-main)" stroke-opacity="0.18" stroke-width="1" />
            <line x1="40" y1="80" x2="620" y2="80" stroke="var(--border-main)" stroke-opacity="0.18" stroke-width="1" />
            <line x1="40" y1="130" x2="620" y2="130" stroke="var(--border-main)" stroke-opacity="0.18" stroke-width="1" />
            <line x1="40" y1="180" x2="620" y2="180" stroke="var(--border-main)" stroke-width="2" />

            <!-- Area Fill (Ryo Cyan) -->
            <polygon
              points="50,180 50,145 145,120 240,135 335,88 430,96 525,52 610,38 610,180"
              fill="#38BDF8"
              fill-opacity="0.35"
            />

            <!-- Previous Period Dashed Line -->
            <polyline
              points="50,162 145,150 240,156 335,126 430,132 525,105 610,94"
              stroke="#FF5D8F"
              stroke-width="2.5"
              stroke-dasharray="6 5"
            />

            <!-- Current Period Bold Line -->
            <polyline
              points="50,145 145,120 240,135 335,88 430,96 525,52 610,38"
              stroke="var(--border-main)"
              stroke-width="3.5"
              stroke-linejoin="miter"
            />

            <!-- Circular Data Nodes -->
            <circle cx="50" cy="145" r="5" fill="#FFE600" stroke="var(--border-main)" stroke-width="2.5" />
            <circle cx="145" cy="120" r="5" fill="#FFE600" stroke="var(--border-main)" stroke-width="2.5" />
            <circle cx="240" cy="135" r="5" fill="#FFE600" stroke="var(--border-main)" stroke-width="2.5" />
            <circle cx="335" cy="88" r="5" fill="#FFE600" stroke="var(--border-main)" stroke-width="2.5" />
            <circle cx="430" cy="96" r="5" fill="#FFE600" stroke="var(--border-main)" stroke-width="2.5" />
            <circle cx="525" cy="52" r="5" fill="#FFE600" stroke="var(--border-main)" stroke-width="2.5" />
            <circle cx="610" cy="38" r="6" fill="#FF5D8F" stroke="var(--border-main)" stroke-width="2.5" />

            <!-- X Axis Labels -->
            <text x="50" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">W1</text>
            <text x="145" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">W2</text>
            <text x="240" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">W3</text>
            <text x="335" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">W4</text>
            <text x="430" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">W5</text>
            <text x="525" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">W6</text>
            <text x="610" y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">NOW</text>
          </svg>
        </div>
      </div>

      <!-- Sales by Category Donut Chart (4 Cols) -->
      <div class="lg:col-span-4 nb-card p-4 sm:p-6 flex flex-col justify-between space-y-4">
        <div class="pb-3 border-b-[3px] border-[var(--border-main)]">
          <h3 class="font-display text-base uppercase">SALES BY CATEGORY</h3>
          <p class="font-mono text-[11px] text-[var(--text-muted)]">
            SHARE OF UNITS SOLD
          </p>
        </div>

        <div class="flex items-center justify-center py-2">
          <svg class="w-full max-w-44 h-auto" viewBox="0 0 120 120" role="img" aria-label="Share of units sold by category">
            <circle
              cx="60"
              cy="60"
              r="42"
              fill="none"
              stroke="var(--bg-muted)"
              stroke-width="20"
            />
            <circle
              v-for="seg in donutSegments"
              :key="seg.name"
              cx="60"
              cy="60"
              r="42"
              fill="none"
              :stroke="seg.color"
              stroke-width="20"
              :stroke-dasharray="`${seg.dash} ${circumference - seg.dash}`"
              :stroke-dashoffset="-seg.offset"
              transform="rotate(-90 60 60)"
            />
            <circle
              cx="60"
              cy="60"
              r="31"
              fill="var(--bg-surface)"
              stroke="var(--border-main)"
              stroke-width="2.5"
            />
            <text
              x="60"
              y="58"
              text-anchor="middle"
              fill="var(--text-main)"
              font-size="12"
              font-weight="bold"
              font-family="Space Mono, monospace"
            >
              100%
            </text>
            <text
              x="60"
              y="72"
              text-anchor="middle"
              fill="var(--text-muted)"
              font-size="8"
              font-family="Space Mono, monospace"
            >
              MERCH
            </text>
          </svg>
        </div>

        <div class="space-y-2 font-mono text-xs">
          <div
            v-for="seg in donutSegments"
            :key="seg.name"
            class="flex items-center justify-between gap-2 bg-[var(--bg-muted)] border-2 border-[var(--border-main)] px-2.5 py-1.5"
          >
            <div class="flex items-center gap-2 min-w-0">
              <span
                class="w-3 h-3 border border-[var(--border-main)] flex-shrink-0"
                :style="{ backgroundColor: seg.color }"
              ></span>
              <span class="font-bold truncate">{{ seg.name }}</span>
            </div>
            <span class="shrink-0 font-bold">{{ seg.percent }}%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. Bottom Section: Recent Orders + Top Merch -->
    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <!-- Recent Orders Table (8 Cols) -->
      <div class="xl:col-span-8 nb-card overflow-hidden">
        <div class="p-4 sm:p-5 border-b-[3px] border-[var(--border-main)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-display text-base uppercase">RECENT ORDERS</h3>
            <p class="font-mono text-[11px] text-[var(--text-muted)]">
              UPDATE ORDER STATUS INLINE
            </p>
          </div>
          <NuxtLink to="/admin/transaksi" class="nb-btn-white px-3.5 py-1.5 text-xs">
            VIEW ALL →
          </NuxtLink>
        </div>

        <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Recent orders table, scroll horizontally">
          <table class="w-full min-w-[640px] text-left border-collapse">
            <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
              <tr>
                <th class="p-3.5 whitespace-nowrap">Invoice</th>
                <th class="p-3.5">Customer</th>
                <th class="p-3.5 whitespace-nowrap">Total</th>
                <th class="p-3.5 whitespace-nowrap">Status</th>
                <th class="p-3.5 whitespace-nowrap">Date</th>
              </tr>
            </thead>
            <tbody class="divide-y-2 divide-[var(--border-main)]/20">
              <tr
                v-for="t in recentTransactions"
                :key="t.id"
                class="hover:bg-[var(--bg-muted)]/50 transition-colors"
              >
                <td class="p-3.5 font-mono font-bold whitespace-nowrap">{{ t.invoice_number }}</td>
                <td class="p-3.5">
                  <div class="font-bold">{{ t.customer_name }}</div>
                  <div class="font-mono text-[10px] text-[var(--text-muted)]">{{ t.customer_phone }}</div>
                </td>
                <td class="p-3.5 font-mono font-bold whitespace-nowrap">{{ formatRupiah(t.grand_total) }}</td>
                <td class="p-3.5">
                  <select
                    :value="t.status"
                    @change="(e: any) => updateOrderStatus(t, e.target.value)"
                    aria-label="Order status"
                    class="min-h-11 md:min-h-0 border-2 border-[var(--border-main)] font-mono text-[11px] font-bold uppercase px-2 py-1 cursor-pointer focus:outline-none"
                    :class="getStatusSelectClass(t.status)"
                  >
                    <option value="pending" class="bg-[var(--bg-surface)] text-[var(--text-main)]">pending</option>
                    <option value="processing" class="bg-[var(--bg-surface)] text-[var(--text-main)]">processing</option>
                    <option value="shipped" class="bg-[var(--bg-surface)] text-[var(--text-main)]">shipped</option>
                    <option value="completed" class="bg-[var(--bg-surface)] text-[var(--text-main)]">completed</option>
                    <option value="cancelled" class="bg-[var(--bg-surface)] text-[var(--text-main)]">cancelled</option>
                  </select>
                </td>
                <td class="p-3.5 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                  {{ formatDate(t.created_at) }}
                </td>
              </tr>

              <tr v-if="recentTransactions.length === 0">
                <td colspan="5" class="p-8 text-center font-mono text-[var(--text-muted)]">
                  No recent orders recorded yet.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Top Merch List (4 Cols) -->
      <div class="xl:col-span-4 nb-card overflow-hidden">
        <div class="p-4 sm:p-5 border-b-[3px] border-[var(--border-main)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-display text-base uppercase">TOP MERCH</h3>
            <p class="font-mono text-[11px] text-[var(--text-muted)]">
              BEST SELLING ITEMS
            </p>
          </div>
          <NuxtLink to="/admin/product" class="nb-btn-white px-3 py-1.5 text-xs">
            MANAGE →
          </NuxtLink>
        </div>

        <div class="divide-y-2 divide-[var(--border-main)]/20 p-4 space-y-3">
          <div
            v-for="p in topProducts"
            :key="p.id"
            class="pt-3 first:pt-0 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <div class="flex flex-1 items-center gap-3 min-w-0">
              <img
                :src="p.image_url"
                :alt="p.name"
                class="w-11 h-11 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)] flex-shrink-0"
              />
              <div class="min-w-0">
                <p class="font-bold truncate">{{ p.name }}</p>
                <p class="font-mono text-[10px] text-[var(--text-muted)]">
                  KB-{{ String(p.id).padStart(3, "0") }} • {{ p.sold_count }} SOLD
                </p>
              </div>
            </div>
            <span class="font-mono font-bold flex-shrink-0">
              {{ formatRupiah(p.discount_price > 0 ? p.discount_price : p.price) }}
            </span>
          </div>

          <div v-if="topProducts.length === 0" class="py-8 text-center font-mono text-xs text-[var(--text-muted)]">
            No products yet.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useFormat } from "~/composables/useFormat";

definePageMeta({ layout: "admin" });

const authStore = useAuthStore();
const { apiFetch } = useApi();
const { formatRupiah, formatDate } = useFormat();
const toast = useToast();

const stats = ref({
  total_revenue: 0,
  total_transactions: 0,
  total_products: 0,
  total_users: 0,
});
const recentTransactions = ref<any[]>([]);
const products = ref<any[]>([]);

const circumference = 2 * Math.PI * 42;
const bandColors = ["#FF5D8F", "#FFE600", "#38BDF8", "#4ADE80"];

const totalSoldCount = computed(() => {
  return products.value.reduce((acc, p) => acc + (p.sold_count || 0), 0);
});

const topProducts = computed(() => {
  return [...products.value]
    .sort((a, b) => (b.sold_count || 0) - (a.sold_count || 0))
    .slice(0, 5);
});

const donutSegments = computed(() => {
  const map = new Map<string, number>();
  for (const p of products.value) {
    const catName = p.category?.name || "Other";
    const sold = Math.max(1, p.sold_count || 1);
    map.set(catName, (map.get(catName) || 0) + sold);
  }

  const entries = Array.from(map.entries());
  if (entries.length === 0) {
    return [
      { name: "Apparel & Tees", percent: 40, color: bandColors[0], dash: circumference * 0.4, offset: 0 },
      { name: "Music & Vinyl", percent: 25, color: bandColors[1], dash: circumference * 0.25, offset: circumference * 0.4 },
      { name: "Accessories & Picks", percent: 20, color: bandColors[2], dash: circumference * 0.2, offset: circumference * 0.65 },
      { name: "Posters", percent: 15, color: bandColors[3], dash: circumference * 0.15, offset: circumference * 0.85 },
    ];
  }

  const total = entries.reduce((acc, [, val]) => acc + val, 0);
  let cumulativeOffset = 0;
  return entries.slice(0, 4).map(([name, val], idx) => {
    const ratio = val / total;
    const dash = ratio * circumference;
    const seg = {
      name,
      percent: Math.round(ratio * 100),
      color: bandColors[idx % bandColors.length],
      dash,
      offset: cumulativeOffset,
    };
    cumulativeOffset += dash;
    return seg;
  });
});

const getStatusSelectClass = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-[#FFE600] text-[#0F0F0F]";
    case "processing":
      return "bg-[#FF5D8F] text-[#0F0F0F]";
    case "shipped":
      return "bg-[#38BDF8] text-[#0F0F0F]";
    case "completed":
      return "bg-[#4ADE80] text-[#0F0F0F]";
    case "cancelled":
      return "bg-[#FF4D4D] text-[#0F0F0F]";
    default:
      return "bg-[var(--bg-surface)] text-[var(--text-main)]";
  }
};

const updateOrderStatus = async (order: any, status: string) => {
  try {
    await apiFetch(`/admin/transactions/${order.id}/status`, {
      method: "PUT",
      body: { status },
    });
    order.status = status;
    toast.success(`Order ${order.invoice_number} updated to ${status}`, "Status Updated");
  } catch (err: any) {
    toast.error(err.data?.error || "Failed to update status", "Error");
  }
};

onMounted(async () => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }

  try {
    const [statsRes, prodRes]: any = await Promise.all([
      apiFetch("/admin/stats"),
      apiFetch("/admin/products"),
    ]);
    stats.value = statsRes?.stats || stats.value;
    recentTransactions.value = statsRes?.recent_transactions || [];
    products.value = prodRes?.data || [];
  } catch (err) {
    console.error("Error loading admin overview:", err);
  }
});
</script>
