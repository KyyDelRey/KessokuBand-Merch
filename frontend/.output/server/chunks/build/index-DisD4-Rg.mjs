import { _ as _sfc_main$1 } from './AdminSidebar-BI9338Yu.mjs';
import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi, b as useToast } from './server.mjs';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
import './nuxt-link-BP3Ohwlv.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'pinia';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useApi();
    const { formatRupiah } = useFormat();
    useToast();
    const transactions = ref([]);
    const searchQuery = ref("");
    const selectedStatus = ref("all");
    const statusModalOpen = ref(false);
    const detailModalOpen = ref(false);
    const activeTransaction = ref(null);
    const newStatus = ref("pending");
    const getStatusBadgeClass = (status) => {
      switch (status) {
        case "pending":
          return "bg-amber-100 text-amber-800";
        case "processing":
          return "bg-blue-100 text-blue-800";
        case "shipped":
          return "bg-purple-100 text-purple-800";
        case "completed":
          return "bg-emerald-100 text-emerald-800";
        case "cancelled":
          return "bg-rose-100 text-rose-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_AdminSidebar = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen bg-gray-100" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AdminSidebar, null, null, _parent));
      _push(`<div class="flex-1 flex flex-col min-w-0"><header class="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between"><div><h2 class="text-xl font-bold text-gray-800">Manajemen Transaksi</h2><p class="text-xs text-gray-500">Kelola dan perbarui status pesanan seluruh pelanggan</p></div></header><main class="p-8 space-y-4"><div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-wrap items-center justify-between gap-4 text-xs"><div class="flex items-center gap-3 flex-1 max-w-md"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Cari berdasarkan No. Invoice atau Nama Pelanggan..." class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#233a95]"></div><div class="flex items-center gap-2"><span class="text-gray-500 font-medium">Filter Status:</span><select class="px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-[#233a95]"><option value="all"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "all") : ssrLooseEqual(unref(selectedStatus), "all")) ? " selected" : ""}>Semua Status</option><option value="pending"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "pending") : ssrLooseEqual(unref(selectedStatus), "pending")) ? " selected" : ""}>Menunggu Pembayaran (pending)</option><option value="processing"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "processing") : ssrLooseEqual(unref(selectedStatus), "processing")) ? " selected" : ""}>Sedang Dikemas (processing)</option><option value="shipped"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "shipped") : ssrLooseEqual(unref(selectedStatus), "shipped")) ? " selected" : ""}>Sedang Dikirim (shipped)</option><option value="completed"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "completed") : ssrLooseEqual(unref(selectedStatus), "completed")) ? " selected" : ""}>Selesai (completed)</option><option value="cancelled"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "cancelled") : ssrLooseEqual(unref(selectedStatus), "cancelled")) ? " selected" : ""}>Dibatalkan (cancelled)</option></select></div></div><div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"><div class="overflow-x-auto text-xs"><table class="w-full text-left"><thead class="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200"><tr><th class="p-4">No. Invoice</th><th class="p-4">Pelanggan</th><th class="p-4">Alamat Pengiriman</th><th class="p-4">Metode Bayar</th><th class="p-4">Total Belanja</th><th class="p-4">Status</th><th class="p-4 text-right">Aksi</th></tr></thead><tbody class="divide-y divide-gray-100 text-gray-700"><!--[-->`);
      ssrRenderList(unref(transactions), (t) => {
        _push(`<tr class="hover:bg-gray-50"><td class="p-4 font-mono font-bold text-gray-900">${ssrInterpolate(t.invoice_number)}</td><td class="p-4"><div class="font-bold text-gray-900">${ssrInterpolate(t.customer_name)}</div><div class="text-[11px] text-gray-400">${ssrInterpolate(t.customer_phone)}</div></td><td class="p-4 max-w-xs truncate"${ssrRenderAttr("title", t.shipping_address)}>${ssrInterpolate(t.shipping_address)}</td><td class="p-4"><span class="font-medium text-gray-800">${ssrInterpolate(t.payment_method)}</span><div class="text-[10px] text-gray-400">${ssrInterpolate(t.shipping_method)}</div></td><td class="p-4 font-bold text-[#233a95]">${ssrInterpolate(unref(formatRupiah)(t.grand_total))}</td><td class="p-4"><span class="${ssrRenderClass([getStatusBadgeClass(t.status), "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase"])}">${ssrInterpolate(t.status)}</span></td><td class="p-4 text-right space-x-2"><button class="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded font-medium transition"> Detail </button><button class="px-2.5 py-1 bg-[#233a95] hover:bg-[#1a2b6b] text-white rounded font-medium transition shadow-xs"> Ubah Status </button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(transactions).length === 0) {
        _push(`<tr><td colspan="7" class="p-12 text-center text-gray-400"> Tidak ada transaksi yang cocok dengan filter. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div></main></div>`);
      if (unref(statusModalOpen)) {
        _push(`<div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs"><div class="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs"><h3 class="font-bold text-base text-gray-900 pb-2 border-b border-gray-100"> Ubah Status Pesanan </h3><p class="text-gray-500"> Ubah status transaksi untuk Invoice: <strong class="text-gray-800 font-mono">${ssrInterpolate((_a = unref(activeTransaction)) == null ? void 0 : _a.invoice_number)}</strong></p><div><label class="block font-semibold text-gray-700 mb-2">Pilih Status Baru:</label><select class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:border-[#233a95]"><option value="pending"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "pending") : ssrLooseEqual(unref(newStatus), "pending")) ? " selected" : ""}>Menunggu Pembayaran (pending)</option><option value="processing"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "processing") : ssrLooseEqual(unref(newStatus), "processing")) ? " selected" : ""}>Sedang Dikemas (processing)</option><option value="shipped"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "shipped") : ssrLooseEqual(unref(newStatus), "shipped")) ? " selected" : ""}>Sedang Dikirim (shipped)</option><option value="completed"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "completed") : ssrLooseEqual(unref(newStatus), "completed")) ? " selected" : ""}>Pesanan Selesai (completed)</option><option value="cancelled"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "cancelled") : ssrLooseEqual(unref(newStatus), "cancelled")) ? " selected" : ""}>Batalkan Pesanan (cancelled)</option></select></div><div class="pt-4 border-t flex justify-end gap-2"><button class="px-4 py-2 border rounded-lg hover:bg-gray-100 transition font-medium"> Batal </button><button class="px-5 py-2 bg-[#233a95] hover:bg-[#1a2b6b] text-white rounded-lg font-bold transition shadow-sm"> Simpan Perubahan </button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(detailModalOpen) && unref(activeTransaction)) {
        _push(`<div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs"><div class="bg-white rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4 text-xs"><div class="flex items-center justify-between pb-3 border-b"><div><h3 class="font-bold text-base text-gray-900">Detail Lengkap Transaksi</h3><span class="font-mono text-gray-500 font-semibold">${ssrInterpolate(unref(activeTransaction).invoice_number)}</span></div><button class="text-gray-400 hover:text-gray-600 font-bold text-lg">\u2715</button></div><div class="space-y-3"><div class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-gray-700 leading-relaxed"><p class="font-bold text-gray-900">${ssrInterpolate(unref(activeTransaction).customer_name)} (${ssrInterpolate(unref(activeTransaction).customer_phone)})</p><p>${ssrInterpolate(unref(activeTransaction).shipping_address)}</p>`);
        if (unref(activeTransaction).notes) {
          _push(`<p class="mt-1 text-gray-500 italic">Catatan: &quot;${ssrInterpolate(unref(activeTransaction).notes)}&quot;</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div><h4 class="font-bold text-gray-700 uppercase mb-2">Item Produk</h4><div class="divide-y border rounded-lg"><!--[-->`);
        ssrRenderList(unref(activeTransaction).items, (item) => {
          _push(`<div class="p-3 flex justify-between items-center"><div><p class="font-medium text-gray-800">${ssrInterpolate(item.product_name)}</p><p class="text-[10px] text-gray-400">${ssrInterpolate(item.quantity)} x ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p></div><span class="font-bold text-gray-800">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</span></div>`);
        });
        _push(`<!--]--></div></div><div class="space-y-1 pt-2 border-t text-gray-600"><div class="flex justify-between"><span>Total Produk:</span><span>${ssrInterpolate(unref(formatRupiah)(unref(activeTransaction).total_product_price))}</span></div><div class="flex justify-between"><span>Ongkos Kirim (${ssrInterpolate(unref(activeTransaction).shipping_method)}):</span><span>${ssrInterpolate(unref(formatRupiah)(unref(activeTransaction).shipping_cost))}</span></div><div class="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t"><span>Grand Total:</span><span class="text-[#233a95]">${ssrInterpolate(unref(formatRupiah)(unref(activeTransaction).grand_total))}</span></div></div></div><div class="pt-3 border-t flex justify-end"><button class="px-5 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-semibold"> Tutup </button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/transaksi/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DisD4-Rg.mjs.map
