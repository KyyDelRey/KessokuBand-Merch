import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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
  __name: "orders",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useApi();
    const { formatRupiah, formatDate } = useFormat();
    const orders = ref([]);
    const loading = ref(false);
    const activeTab = ref("all");
    const selectedOrder = ref(null);
    const tabs = [
      { label: "Semua", value: "all" },
      { label: "Belum Bayar", value: "pending" },
      { label: "Sedang Dikemas", value: "processing" },
      { label: "Dikirim", value: "shipped" },
      { label: "Selesai", value: "completed" },
      { label: "Dibatalkan", value: "cancelled" }
    ];
    const getServiceFee = (order) => {
      const diff = (order.grand_total || 0) - (order.total_product_price || 0) - (order.shipping_cost || 0);
      return diff > 0 ? diff : 0;
    };
    const getStatusLabel = (status) => {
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
    const getStatusBadgeClass = (status) => {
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-4 mb-6"><div><nav class="flex items-center gap-2 font-mono text-xs font-bold mb-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "bg-white border-2 border-[#0F0F0F] px-2.5 py-0.5 hover:bg-[#FFE600] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` HOME `);
          } else {
            return [
              createTextVNode(" HOME ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span><span class="bg-[#38BDF8] border-2 border-[#0F0F0F] px-2.5 py-0.5"> ORDER MANIFEST </span></nav><h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight"> MY ORDERS &amp; TRACKING </h1></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "nb-btn-yellow px-5 py-2.5 text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` SHOP MORE DROPS \u2192 `);
          } else {
            return [
              createTextVNode(" SHOP MORE DROPS \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex flex-wrap gap-2 mb-6"><!--[-->`);
      ssrRenderList(tabs, (tab) => {
        _push(`<button type="button" class="${ssrRenderClass([
          "px-4 py-2 border-[3px] border-[#0F0F0F] font-bold text-xs uppercase transition-all whitespace-nowrap",
          unref(activeTab) === tab.value ? "bg-[#38BDF8] shadow-[3px_3px_0px_#0F0F0F]" : "bg-white hover:bg-[#FFE600]"
        ])}">${ssrInterpolate(tab.label)}</button>`);
      });
      _push(`<!--]--></div>`);
      if (unref(loading)) {
        _push(`<div class="nb-card p-12 text-center font-mono text-xs font-bold uppercase"> Loading your order manifest... </div>`);
      } else if (unref(orders).length === 0) {
        _push(`<div class="nb-card p-14 text-center space-y-4"><span class="nb-sticker bg-[#FFE600]">EMPTY MANIFEST</span><h2 class="font-display text-xl uppercase">No Orders Found</h2><p class="text-xs text-neutral-600"> Orders you place will appear here as trackable STARRY dispatch tickets. </p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "nb-btn-yellow inline-block px-6 py-2.5 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` START SHOPPING \u2192 `);
            } else {
              return [
                createTextVNode(" START SHOPPING \u2192 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-5"><!--[-->`);
        ssrRenderList(unref(orders), (order) => {
          _push(`<div class="nb-card overflow-hidden"><div class="bg-[#F4F3EE] px-5 py-3.5 border-b-[3px] border-[#0F0F0F] flex flex-wrap items-center justify-between gap-3"><div class="flex items-center gap-3 flex-wrap font-mono text-xs"><span class="bg-[#0F0F0F] text-[#FFE600] px-2.5 py-0.5 font-bold">${ssrInterpolate(order.invoice_number)}</span><span class="text-neutral-600 font-bold">${ssrInterpolate(unref(formatDate)(order.created_at))}</span></div><span class="${ssrRenderClass([getStatusBadgeClass(order.status), "nb-sticker"])}">${ssrInterpolate(getStatusLabel(order.status))}</span></div><div class="p-5 divide-y-2 divide-dashed divide-[#0F0F0F]/25 text-xs"><!--[-->`);
          ssrRenderList(order.items, (item) => {
            var _a;
            _push(`<div class="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"><div class="flex items-center gap-3.5 min-w-0"><img${ssrRenderAttr(
              "src",
              ((_a = item.product) == null ? void 0 : _a.image_url) || "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=200"
            )}${ssrRenderAttr("alt", item.product_name)} class="w-14 h-14 object-cover bg-[#F4F3EE] border-2 border-[#0F0F0F] flex-shrink-0"><div class="min-w-0"><h3 class="font-bold text-sm truncate">${ssrInterpolate(item.product_name)}</h3><p class="font-mono text-[11px] text-neutral-600 mt-0.5"> QTY: ${ssrInterpolate(item.quantity)} \xD7 ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p></div></div><div class="font-mono font-bold text-sm flex-shrink-0">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</div></div>`);
          });
          _push(`<!--]--></div><div class="bg-[#F4F3EE] px-5 py-3.5 border-t-[3px] border-[#0F0F0F] flex flex-wrap items-center justify-between gap-4 text-xs"><div class="font-mono text-[11px] text-neutral-700 space-y-0.5"><div> COURIER: <strong class="text-[#0F0F0F]">${ssrInterpolate(order.shipping_method)}</strong></div><div> PAYMENT: <strong class="text-[#0F0F0F]">${ssrInterpolate(order.payment_method)}</strong></div></div><div class="flex items-center gap-4"><div class="text-right"><span class="font-mono text-[10px] uppercase text-neutral-600 block">GRAND TOTAL</span><span class="font-mono text-lg font-bold text-[#0F0F0F]">${ssrInterpolate(unref(formatRupiah)(order.grand_total))}</span></div><button type="button" class="nb-btn-white px-4 py-2 text-xs"> VIEW TICKET </button></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      if (unref(selectedOrder)) {
        _push(`<div class="fixed inset-0 bg-[#0F0F0F]/70 z-50 flex items-center justify-center p-4"><div class="nb-card max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 text-xs"><div class="flex items-center justify-between pb-3 border-b-[3px] border-[#0F0F0F]"><div><h3 class="font-display text-lg uppercase"> STARRY DISPATCH TICKET </h3><p class="font-mono font-bold text-neutral-600">${ssrInterpolate(unref(selectedOrder).invoice_number)}</p></div><button type="button" aria-label="Close ticket modal" class="w-8 h-8 bg-[#F4F3EE] hover:bg-[#FF4D4D] border-2 border-[#0F0F0F] font-bold flex items-center justify-center"> \u2715 </button></div><div class="space-y-4"><div class="bg-[#F4F3EE] border-2 border-[#0F0F0F] p-3 flex justify-between items-center"><span class="font-mono font-bold uppercase">STATUS</span><span class="${ssrRenderClass([getStatusBadgeClass(unref(selectedOrder).status), "nb-sticker"])}">${ssrInterpolate(getStatusLabel(unref(selectedOrder).status))}</span></div><div><h4 class="font-mono font-bold uppercase mb-1.5"> Shipping Destination </h4><div class="p-3 bg-[#F4F3EE] border-2 border-[#0F0F0F] leading-relaxed"><p class="font-bold">${ssrInterpolate(unref(selectedOrder).customer_name)} (${ssrInterpolate(unref(selectedOrder).customer_phone)}) </p><p>${ssrInterpolate(unref(selectedOrder).shipping_address)}</p>`);
        if (unref(selectedOrder).notes) {
          _push(`<p class="mt-1 font-mono text-[11px] text-neutral-600"> NOTE: &quot;${ssrInterpolate(unref(selectedOrder).notes)}&quot; </p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div><h4 class="font-mono font-bold uppercase mb-1.5">Items</h4><div class="divide-y-2 divide-[#0F0F0F]/20 border-2 border-[#0F0F0F]"><!--[-->`);
        ssrRenderList(unref(selectedOrder).items, (item) => {
          _push(`<div class="p-2.5 flex justify-between items-center"><div><p class="font-bold">${ssrInterpolate(item.product_name)}</p><p class="font-mono text-[10px] text-neutral-600">${ssrInterpolate(item.quantity)} \xD7 ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p></div><span class="font-mono font-bold">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</span></div>`);
        });
        _push(`<!--]--></div></div><div class="pt-3 border-t-[3px] border-[#0F0F0F] space-y-1.5 font-mono"><div class="flex justify-between"><span>PRODUCT SUBTOTAL:</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).total_product_price))}</span></div><div class="flex justify-between"><span>SHIPPING (${ssrInterpolate(unref(selectedOrder).shipping_method)}):</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).shipping_cost))}</span></div>`);
        if (getServiceFee(unref(selectedOrder)) > 0) {
          _push(`<div class="flex justify-between"><span>SERVICE FEE:</span><span>${ssrInterpolate(unref(formatRupiah)(getServiceFee(unref(selectedOrder))))}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex justify-between font-bold text-sm bg-[#FFE600] border-2 border-[#0F0F0F] p-2.5 mt-2"><span>GRAND TOTAL:</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).grand_total))}</span></div></div></div><div class="pt-2 flex justify-end"><button type="button" class="nb-btn-yellow px-6 py-2 text-xs"> CLOSE TICKET </button></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/orders.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=orders-Cqv4T-6Y.mjs.map
