<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <nav class="flex items-center gap-2 font-mono text-xs font-bold mb-2">
          <NuxtLink
            to="/"
            class="bg-white border-2 border-[#0F0F0F] px-2.5 py-0.5 hover:bg-[#FFE600] transition-colors"
          >
            HOME
          </NuxtLink>
          <span>/</span>
          <span class="bg-[#38BDF8] border-2 border-[#0F0F0F] px-2.5 py-0.5">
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
          'px-4 py-2 border-[3px] border-[#0F0F0F] font-bold text-xs uppercase transition-all whitespace-nowrap',
          activeTab === tab.value
            ? 'bg-[#38BDF8] shadow-[3px_3px_0px_#0F0F0F]'
            : 'bg-white hover:bg-[#FFE600]',
        ]"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Loading -->
    <div
      v-if="loading"
      class="nb-card p-12 text-center font-mono text-xs font-bold uppercase"
    >
      Loading your order manifest...
    </div>

    <!-- Empty -->
    <div
      v-else-if="orders.length === 0"
      class="nb-card p-14 text-center space-y-4"
    >
      <span class="nb-sticker bg-[#FFE600]">EMPTY MANIFEST</span>
      <h2 class="font-display text-xl uppercase">No Orders Found</h2>
      <p class="text-xs text-neutral-600">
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
          class="bg-[#F4F3EE] px-5 py-3.5 border-b-[3px] border-[#0F0F0F] flex flex-wrap items-center justify-between gap-3"
        >
          <div class="flex items-center gap-3 flex-wrap font-mono text-xs">
            <span class="bg-[#0F0F0F] text-[#FFE600] px-2.5 py-0.5 font-bold">
              {{ order.invoice_number }}
            </span>
            <span class="text-neutral-600 font-bold">{{
              formatDate(order.created_at)
            }}</span>
          </div>

          <span class="nb-sticker" :class="getStatusBadgeClass(order.status)">
            {{ getStatusLabel(order.status) }}
          </span>
        </div>

        <!-- Items List -->
        <div class="p-5 divide-y-2 divide-dashed divide-[#0F0F0F]/25 text-xs">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
          >
            <div class="flex items-center gap-3.5 min-w-0">
              <img
                :src="
                  item.product?.image_url ||
                  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=200'
                "
                :alt="item.product_name"
                class="w-14 h-14 object-cover bg-[#F4F3EE] border-2 border-[#0F0F0F] flex-shrink-0"
              />
              <div class="min-w-0">
                <h3 class="font-bold text-sm truncate">
                  {{ item.product_name }}
                </h3>
                <p class="font-mono text-[11px] text-neutral-600 mt-0.5">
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
          class="bg-[#F4F3EE] px-5 py-3.5 border-t-[3px] border-[#0F0F0F] flex flex-wrap items-center justify-between gap-4 text-xs"
        >
          <div class="font-mono text-[11px] text-neutral-700 space-y-0.5">
            <div>
              COURIER:
              <strong class="text-[#0F0F0F]">{{
                order.shipping_method
              }}</strong>
            </div>
            <div>
              PAYMENT:
              <strong class="text-[#0F0F0F]">{{ order.payment_method }}</strong>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div class="text-right">
              <span
                class="font-mono text-[10px] uppercase text-neutral-600 block"
                >GRAND TOTAL</span
              >
              <span class="font-mono text-lg font-bold text-[#0F0F0F]">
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
      class="fixed inset-0 bg-[#0F0F0F]/70 z-50 flex items-center justify-center p-4"
      @click.self="selectedOrder = null"
    >
      <div
        class="nb-card max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 text-xs"
      >
        <div
          class="flex items-center justify-between pb-3 border-b-[3px] border-[#0F0F0F]"
        >
          <div>
            <h3 class="font-display text-lg uppercase">
              STARRY DISPATCH TICKET
            </h3>
            <p class="font-mono font-bold text-neutral-600">
              {{ selectedOrder.invoice_number }}
            </p>
          </div>
          <button
            type="button"
            @click="selectedOrder = null"
            aria-label="Close ticket modal"
            class="w-8 h-8 bg-[#F4F3EE] hover:bg-[#FF4D4D] border-2 border-[#0F0F0F] font-bold flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div class="space-y-4">
          <div
            class="bg-[#F4F3EE] border-2 border-[#0F0F0F] p-3 flex justify-between items-center"
          >
            <span class="font-mono font-bold uppercase">STATUS</span>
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
              class="p-3 bg-[#F4F3EE] border-2 border-[#0F0F0F] leading-relaxed"
            >
              <p class="font-bold">
                {{ selectedOrder.customer_name }} ({{
                  selectedOrder.customer_phone
                }})
              </p>
              <p>{{ selectedOrder.shipping_address }}</p>
              <p
                v-if="selectedOrder.notes"
                class="mt-1 font-mono text-[11px] text-neutral-600"
              >
                NOTE: "{{ selectedOrder.notes }}"
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-mono font-bold uppercase mb-1.5">Items</h4>
            <div
              class="divide-y-2 divide-[#0F0F0F]/20 border-2 border-[#0F0F0F]"
            >
              <div
                v-for="item in selectedOrder.items"
                :key="item.id"
                class="p-2.5 flex justify-between items-center"
              >
                <div>
                  <p class="font-bold">{{ item.product_name }}</p>
                  <p class="font-mono text-[10px] text-neutral-600">
                    {{ item.quantity }} × {{ formatRupiah(item.product_price) }}
                  </p>
                </div>
                <span class="font-mono font-bold">{{
                  formatRupiah(item.subtotal)
                }}</span>
              </div>
            </div>
          </div>

          <div
            class="pt-3 border-t-[3px] border-[#0F0F0F] space-y-1.5 font-mono"
          >
            <div class="flex justify-between">
              <span>PRODUCT SUBTOTAL:</span>
              <span>{{ formatRupiah(selectedOrder.total_product_price) }}</span>
            </div>
            <div class="flex justify-between">
              <span>SHIPPING ({{ selectedOrder.shipping_method }}):</span>
              <span>{{ formatRupiah(selectedOrder.shipping_cost) }}</span>
            </div>
            <div
              v-if="getServiceFee(selectedOrder) > 0"
              class="flex justify-between"
            >
              <span>SERVICE FEE:</span>
              <span>{{ formatRupiah(getServiceFee(selectedOrder)) }}</span>
            </div>
            <div
              class="flex justify-between font-bold text-sm bg-[#FFE600] border-2 border-[#0F0F0F] p-2.5 mt-2"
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
      return "bg-[#FFE600] text-[#0F0F0F]";
    case "processing":
      return "bg-[#38BDF8] text-[#0F0F0F]";
    case "shipped":
      return "bg-[#0F0F0F] text-[#38BDF8]";
    case "completed":
      return "bg-[#4ADE80] text-[#0F0F0F]";
    case "cancelled":
      return "bg-[#FF4D4D] text-[#0F0F0F]";
    default:
      return "bg-white text-[#0F0F0F]";
  }
};

onMounted(() => {
  fetchOrders();
});
</script>
