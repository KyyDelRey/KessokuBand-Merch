import { _ as _sfc_main$1 } from './AdminSidebar-BI9338Yu.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi } from './server.mjs';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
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
    const authStore = useAuthStore();
    useApi();
    const { formatRupiah, formatDate } = useFormat();
    const stats = ref({
      total_revenue: 0,
      total_transactions: 0,
      total_products: 0,
      total_users: 0
    });
    const recentTransactions = ref([]);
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
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen bg-gray-100" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AdminSidebar, null, null, _parent));
      _push(`<div class="flex-1 flex flex-col min-w-0"><header class="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between shadow-xs"><div><h2 class="text-xl font-bold text-gray-800">Store Dashboard</h2><p class="text-xs text-gray-500">Summary and performance analytics of DukaMarket</p></div><div class="flex items-center gap-3 text-xs"><span class="bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-1 rounded-full">Server API Online</span><span class="text-gray-600 font-medium">${ssrInterpolate((_a = unref(authStore).user) == null ? void 0 : _a.name)} (Administrator)</span></div></header><main class="p-8 space-y-6"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"><div class="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between"><div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Revenue</p><h3 class="text-2xl font-black text-emerald-600 mt-1">${ssrInterpolate(unref(formatRupiah)(unref(stats).total_revenue))}</h3><p class="text-[11px] text-gray-400 mt-1">From completed orders</p></div><div class="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div></div><div class="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between"><div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Orders</p><h3 class="text-2xl font-black text-[#233a95] mt-1">${ssrInterpolate(unref(stats).total_transactions)}</h3><p class="text-[11px] text-gray-400 mt-1">Customer checkouts</p></div><div class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#233a95]"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg></div></div><div class="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between"><div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Products</p><h3 class="text-2xl font-black text-blue-600 mt-1">${ssrInterpolate(unref(stats).total_products)}</h3><p class="text-[11px] text-gray-400 mt-1">Active items in catalog</p></div><div class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg></div></div><div class="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between"><div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Users</p><h3 class="text-2xl font-black text-purple-600 mt-1">${ssrInterpolate(unref(stats).total_users)}</h3><p class="text-[11px] text-gray-400 mt-1">Registered members</p></div><div class="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg></div></div></div><div class="grid grid-cols-2 md:grid-cols-4 gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/transaksi",
        class: "bg-white p-4 rounded-lg border border-gray-200 hover:border-[#233a95] shadow-xs flex items-center gap-3 transition group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-2 rounded bg-blue-100 text-[#233a95] group-hover:bg-[#233a95] group-hover:text-white transition"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"${_scopeId}></path></svg></div><div${_scopeId}><p class="font-bold text-xs text-gray-800"${_scopeId}>Manage Orders</p><p class="text-[10px] text-gray-500"${_scopeId}>Update status</p></div>`);
          } else {
            return [
              createVNode("div", { class: "p-2 rounded bg-blue-100 text-[#233a95] group-hover:bg-[#233a95] group-hover:text-white transition" }, [
                (openBlock(), createBlock("svg", {
                  class: "w-5 h-5",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  })
                ]))
              ]),
              createVNode("div", null, [
                createVNode("p", { class: "font-bold text-xs text-gray-800" }, "Manage Orders"),
                createVNode("p", { class: "text-[10px] text-gray-500" }, "Update status")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/product",
        class: "bg-white p-4 rounded-lg border border-gray-200 hover:border-[#233a95] shadow-xs flex items-center gap-3 transition group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-2 rounded bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId}></path></svg></div><div${_scopeId}><p class="font-bold text-xs text-gray-800"${_scopeId}>Master Products</p><p class="text-[10px] text-gray-500"${_scopeId}>Add &amp; edit catalog</p></div>`);
          } else {
            return [
              createVNode("div", { class: "p-2 rounded bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition" }, [
                (openBlock(), createBlock("svg", {
                  class: "w-5 h-5",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M12 4v16m8-8H4"
                  })
                ]))
              ]),
              createVNode("div", null, [
                createVNode("p", { class: "font-bold text-xs text-gray-800" }, "Master Products"),
                createVNode("p", { class: "text-[10px] text-gray-500" }, "Add & edit catalog")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/kategori",
        class: "bg-white p-4 rounded-lg border border-gray-200 hover:border-[#233a95] shadow-xs flex items-center gap-3 transition group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-2 rounded bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"${_scopeId}></path></svg></div><div${_scopeId}><p class="font-bold text-xs text-gray-800"${_scopeId}>Master Categories</p><p class="text-[10px] text-gray-500"${_scopeId}>Departments</p></div>`);
          } else {
            return [
              createVNode("div", { class: "p-2 rounded bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition" }, [
                (openBlock(), createBlock("svg", {
                  class: "w-5 h-5",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                  })
                ]))
              ]),
              createVNode("div", null, [
                createVNode("p", { class: "font-bold text-xs text-gray-800" }, "Master Categories"),
                createVNode("p", { class: "text-[10px] text-gray-500" }, "Departments")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/slides",
        class: "bg-white p-4 rounded-lg border border-gray-200 hover:border-[#233a95] shadow-xs flex items-center gap-3 transition group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="p-2 rounded bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"${_scopeId}></path></svg></div><div${_scopeId}><p class="font-bold text-xs text-gray-800"${_scopeId}>Promo Slides</p><p class="text-[10px] text-gray-500"${_scopeId}>Home banners</p></div>`);
          } else {
            return [
              createVNode("div", { class: "p-2 rounded bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition" }, [
                (openBlock(), createBlock("svg", {
                  class: "w-5 h-5",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  })
                ]))
              ]),
              createVNode("div", null, [
                createVNode("p", { class: "font-bold text-xs text-gray-800" }, "Promo Slides"),
                createVNode("p", { class: "text-[10px] text-gray-500" }, "Home banners")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"><div class="p-5 border-b border-gray-200 flex items-center justify-between"><h3 class="font-bold text-sm text-gray-800">Recent Customer Transactions</h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/transaksi",
        class: "text-xs text-[#233a95] font-bold hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` View All \u2192 `);
          } else {
            return [
              createTextVNode(" View All \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="overflow-x-auto text-xs"><table class="w-full text-left"><thead class="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200"><tr><th class="p-3.5">Invoice</th><th class="p-3.5">Pelanggan</th><th class="p-3.5">Pembayaran</th><th class="p-3.5">Total Belanja</th><th class="p-3.5">Status</th><th class="p-3.5">Tanggal</th></tr></thead><tbody class="divide-y divide-gray-100 text-gray-700"><!--[-->`);
      ssrRenderList(unref(recentTransactions), (t) => {
        _push(`<tr class="hover:bg-gray-50"><td class="p-3.5 font-mono font-bold text-gray-900">${ssrInterpolate(t.invoice_number)}</td><td class="p-3.5"><div class="font-medium text-gray-900">${ssrInterpolate(t.customer_name)}</div><div class="text-[10px] text-gray-400">${ssrInterpolate(t.customer_phone)}</div></td><td class="p-3.5">${ssrInterpolate(t.payment_method)}</td><td class="p-3.5 font-bold text-emerald-600">${ssrInterpolate(unref(formatRupiah)(t.grand_total))}</td><td class="p-3.5"><span class="${ssrRenderClass([getStatusBadgeClass(t.status), "px-2 py-0.5 rounded text-[10px] font-bold uppercase"])}">${ssrInterpolate(t.status)}</span></td><td class="p-3.5 text-gray-400">${ssrInterpolate(unref(formatDate)(t.created_at))}</td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(recentTransactions).length === 0) {
        _push(`<tr><td colspan="6" class="p-8 text-center text-gray-400"> Belum ada transaksi pelanggan tercatat. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div></main></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BjPtKmDh.mjs.map
