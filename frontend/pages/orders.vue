<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-2" style="color: var(--text-main);">
          <NuxtLink
            to="/"
            class="border-2 px-2.5 py-0.5 hover:bg-[#FFE600] hover:text-[#0D0D11] transition-colors"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
          >
            HOME
          </NuxtLink>
          <span>/</span>
          <span class="bg-[#38BDF8] border-2 px-2.5 py-0.5" style="color: #0D0D11; border-color: var(--border-main);">
            ORDER MANIFEST
          </span>
        </nav>
        <h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight">
          MY ORDERS &amp; TRACKING
        </h1>
      </div>
      <NuxtLink to="/products" class="nb-btn-yellow px-5 py-2.5 text-xs">
        SHOP MORE DROPS →
      </NuxtLink>
    </div>

    <!-- Filter Tabs -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        type="button"
        @click="changeTab(tab.value)"
        :class="[
          'min-h-11 md:min-h-0 px-4 py-2 border-[3px] font-bold text-xs uppercase transition-all whitespace-nowrap',
          activeTab === tab.value
            ? 'bg-[#38BDF8] text-[#0D0D11] shadow-[3px_3px_0px_var(--shadow-btn)]'
            : 'bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#FFE600] hover:text-[#0D0D11]',
        ]"
        style="border-color: var(--border-main);"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Loading -->
    <div
      v-if="loading"
      class="nb-card p-6 sm:p-12 text-center font-mono text-xs font-bold uppercase"
    >
      Loading your order manifest...
    </div>

    <!-- Empty -->
    <div
      v-else-if="orders.length === 0"
      class="nb-card p-6 sm:p-14 text-center space-y-4"
    >
      <span class="nb-sticker bg-[#FFE600]">EMPTY MANIFEST</span>
      <h2 class="font-display text-xl uppercase">No Orders Found</h2>
      <p class="text-xs text-[var(--text-muted)]">
        Orders you place will appear here as trackable STARRY dispatch tickets.
      </p>
      <NuxtLink
        to="/products"
        class="nb-btn-yellow inline-block px-6 py-2.5 text-xs"
      >
        START SHOPPING →
      </NuxtLink>
    </div>

    <!-- Ticket / Manifest Cards -->
    <div v-else class="space-y-5">
      <div
        v-for="order in orders"
        :key="order.id"
        class="nb-card overflow-hidden"
      >
        <!-- Ticket Header -->
        <div
          class="px-3 sm:px-5 py-3.5 border-b-[3px] flex flex-wrap items-center justify-between gap-2 sm:gap-3"
          style="background-color: var(--bg-muted); border-color: var(--border-main);"
        >
          <div class="min-w-0 max-w-full flex items-center gap-2 sm:gap-3 flex-wrap font-mono text-xs">
            <span class="max-w-full [overflow-wrap:anywhere] px-2.5 py-0.5 font-bold" style="background-color: #0D0D11; color: #FFE600;">
              {{ order.invoice_number }}
            </span>
            <span class="font-bold" style="color: var(--text-muted);">{{
              formatDate(order.created_at)
            }}</span>
          </div>

          <span class="nb-sticker" :class="getStatusBadgeClass(order.status)">
            {{ getStatusLabel(order.status) }}
          </span>
        </div>

        <!-- Items List -->
        <div class="p-3 sm:p-5 divide-y-2 divide-dashed divide-[var(--border-soft)] text-xs" style="color: var(--text-main);">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="py-3 first:pt-0 last:pb-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4"
          >
            <div class="flex flex-1 items-center gap-3 sm:gap-3.5 min-w-0">
              <img
                :src="item.product?.image_url || 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=200'"
                :alt="item.product_name"
                class="w-14 h-14 object-cover border-2 flex-shrink-0"
                style="background-color: var(--bg-muted); border-color: var(--border-main);"
              />
              <div class="min-w-0">
                <h3 class="font-bold text-sm truncate">
                  {{ item.product_name }}
                </h3>
                <p class="font-mono text-[11px] mt-0.5" style="color: var(--text-muted);">
                  QTY: {{ item.quantity }} ×
                  {{ formatRupiah(item.product_price) }}
                </p>
              </div>
            </div>
            <div class="font-mono font-bold text-sm flex-shrink-0">
              {{ formatRupiah(item.subtotal) }}
            </div>
          </div>
        </div>

        <!-- Ticket Footer -->
        <div
          class="px-3 sm:px-5 py-3.5 border-t-[3px] flex flex-wrap items-center justify-between gap-4 text-xs break-words"
          style="background-color: var(--bg-surface); border-color: var(--border-main);"
        >
          <div class="min-w-0 [overflow-wrap:anywhere] font-mono text-[11px] space-y-0.5" style="color: var(--text-muted);">
            <div>
              COURIER:
              <strong style="color: var(--text-main);">{{
                order.shipping_method
              }}</strong>
            </div>
            <div>
              PAYMENT:
              <strong style="color: var(--text-main);">{{ order.payment_method }}</strong>
            </div>
          </div>

          <div class="flex w-full sm:w-auto flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div class="min-w-0 sm:text-right">
              <span
                class="font-mono text-[10px] uppercase block"
                style="color: var(--text-muted);"
                >GRAND TOTAL</span
              >
              <span class="font-mono text-lg font-bold" style="color: var(--text-main);">
                {{ formatRupiah(order.grand_total) }}
              </span>
            </div>

            <button
              type="button"
              @click="openDetail(order)"
              class="nb-btn-white px-4 py-2 text-xs"
            >
              VIEW TICKET
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Rincian Pesanan -->
    <div
      v-if="selectedOrder"
      class="fixed inset-0 bg-[#0F0F0F]/70 z-[80] flex items-center justify-center p-4"
      @click.self="selectedOrder = null"
    >
      <div
        class="nb-card nb-modal-panel max-w-xl w-full p-4 sm:p-6 space-y-5 text-xs"
      >
        <div
          class="flex items-center justify-between gap-3 pb-3 border-b-[3px]"
          style="border-color: var(--border-main);"
        >
          <div>
            <h3 class="font-display text-lg uppercase" style="color: var(--text-main);">
              STARRY DISPATCH TICKET
            </h3>
            <p class="font-mono font-bold" style="color: var(--text-muted);">
              {{ selectedOrder.invoice_number }}
            </p>
          </div>
          <button
            type="button"
            @click="selectedOrder = null"
            aria-label="Close ticket modal"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 border-2 font-bold flex items-center justify-center"
            style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
          >
            ✕
          </button>
        </div>

        <div class="space-y-4">
          <div
            class="border-2 p-3 flex flex-wrap justify-between items-center gap-2"
            style="background-color: var(--bg-muted); border-color: var(--border-main);"
          >
            <span class="font-mono font-bold uppercase" style="color: var(--text-main);">STATUS</span>
            <span
              class="nb-sticker"
              :class="getStatusBadgeClass(selectedOrder.status)"
            >
              {{ getStatusLabel(selectedOrder.status) }}
            </span>
          </div>

          <div>
            <h4 class="font-mono font-bold uppercase mb-1.5">
              Shipping Destination
            </h4>
            <div
              class="p-3 border-2 leading-relaxed"
              style="background-color: var(--bg-muted); border-color: var(--border-main); color: var(--text-main);"
            >
              <p class="font-bold">
                {{ selectedOrder.customer_name }} ({{
                  selectedOrder.customer_phone
                }})
              </p>
              <p>{{ selectedOrder.shipping_address }}</p>
              <p
                v-if="selectedOrder.notes"
                class="mt-1 font-mono text-[11px]"
                style="color: var(--text-muted);"
              >
                NOTE: "{{ selectedOrder.notes }}"
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-mono font-bold uppercase mb-1.5">Items</h4>
            <div
              class="divide-y-2 border-2"
              style="border-color: var(--border-main);"
            >
              <div
                v-for="item in selectedOrder.items"
                :key="item.id"
                class="p-2.5 flex flex-wrap sm:flex-nowrap justify-between items-center gap-3"
                style="border-color: var(--border-soft);"
              >
                <div>
                  <p class="font-bold">{{ item.product_name }}</p>
                  <p class="font-mono text-[10px]" style="color: var(--text-muted);">
                    {{ item.quantity }} × {{ formatRupiah(item.product_price) }}
                  </p>
                </div>
                <span class="font-mono font-bold" style="color: var(--text-main);">{{
                  formatRupiah(item.subtotal)
                }}</span>
              </div>
            </div>
          </div>

          <div
            class="pt-3 border-t-[3px] space-y-1.5 font-mono"
            style="border-color: var(--border-main); color: var(--text-main);"
          >
            <div class="flex flex-wrap justify-between gap-2">
              <span>PRODUCT SUBTOTAL:</span>
              <span>{{ formatRupiah(selectedOrder.total_product_price) }}</span>
            </div>
            <div class="flex flex-col sm:flex-row sm:justify-between gap-2">
              <span>SHIPPING ({{ selectedOrder.shipping_method }}):</span>
              <span>{{ formatRupiah(selectedOrder.shipping_cost) }}</span>
            </div>
            <div
              v-if="getServiceFee(selectedOrder) > 0"
              class="flex flex-wrap justify-between gap-2"
            >
              <span>SERVICE FEE:</span>
              <span>{{ formatRupiah(getServiceFee(selectedOrder)) }}</span>
            </div>
            <div
              class="flex flex-wrap justify-between gap-2 font-bold text-sm bg-[#FFE600] border-2 p-2.5 mt-2"
              style="color: #0D0D11; border-color: var(--border-main);"
            >
              <span>GRAND TOTAL:</span>
              <span>{{ formatRupiah(selectedOrder.grand_total) }}</span>
            </div>
          </div>
        </div>

        <div class="pt-2 flex justify-end">
          <button
            type="button"
            @click="selectedOrder = null"
            class="nb-btn-yellow px-6 py-2 text-xs"
          >
            CLOSE TICKET
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useFormat } from "~/composables/useFormat";

const authStore = useAuthStore();
const { apiFetch } = useApi();
const { formatRupiah, formatDate } = useFormat();

const orders = ref<any[]>([]);
const loading = ref(false);
const activeTab = ref("all");
const selectedOrder = ref<any>(null);

const tabs = [
  { label: "Semua", value: "all" },
  { label: "Belum Bayar", value: "pending" },
  { label: "Sedang Dikemas", value: "processing" },
  { label: "Dikirim", value: "shipped" },
  { label: "Selesai", value: "completed" },
  { label: "Dibatalkan", value: "cancelled" },
];

const fetchOrders = async () => {
  if (!authStore.isAuthenticated) {
    navigateTo("/login");
    return;
  }
  loading.value = true;
  try {
    const url =
      activeTab.value === "all"
        ? "/orders"
        : `/orders?status=${activeTab.value}`;
    const res: any = await apiFetch(url);
    orders.value = res.data || [];
  } catch (err) {
    console.error("Error orders:", err);
  } finally {
    loading.value = false;
  }
};

const changeTab = (tab: string) => {
  activeTab.value = tab;
  fetchOrders();
};

const openDetail = (order: any) => {
  selectedOrder.value = order;
};

const getServiceFee = (order: any) => {
  const diff =
    (order.grand_total || 0) -
    (order.total_product_price || 0) -
    (order.shipping_cost || 0);
  return diff > 0 ? diff : 0;
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "pending":
      return "Belum Bayar";
    case "processing":
      return "Sedang Dikemas";
    case "shipped":
      return "Sedang Dikirim";
    case "completed":
      return "Pesanan Selesai";
    case "cancelled":
      return "Dibatalkan";
    default:
      return status;
  }
};

const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-[#FFE600] text-[#0D0D11]";
    case "processing":
      return "bg-[#FF5D8F] text-[#0D0D11]";
    case "shipped":
      return "bg-[#38BDF8] text-[#0D0D11]";
    case "completed":
      return "bg-[#4ADE80] text-[#0D0D11]";
    case "cancelled":
      return "bg-[#FF4D4D] text-[#0D0D11]";
    default:
      return "bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--border-main)]";
  }
};

onMounted(() => {
  fetchOrders();
});
</script>
