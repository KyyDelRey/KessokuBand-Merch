import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useAuthStore, a as useCartStore, b as useToast } from './server.mjs';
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
  __name: "cart",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    const { formatRupiah } = useFormat();
    useToast();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full" }, _attrs))}><nav class="flex items-center gap-2 font-mono text-xs font-bold mb-6">`);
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
      _push(`<span>/</span><span class="bg-[#FFE600] border-2 border-[#0F0F0F] px-2.5 py-0.5"> SHOPPING BAG </span></nav>`);
      if (!unref(authStore).isAuthenticated) {
        _push(`<div class="nb-card p-12 text-center space-y-4"><span class="nb-sticker bg-[#FF5D8F] text-[#0F0F0F]">AUTH REQUIRED</span><h1 class="font-display text-2xl uppercase">Sign In To View Your Bag</h1><p class="text-xs text-neutral-600 max-w-sm mx-auto"> Log in to your Kessoku Band Fan Club account to manage your saved merch items and checkout. </p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "nb-btn-yellow inline-block px-8 py-3 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` SIGN IN NOW \u2192 `);
            } else {
              return [
                createTextVNode(" SIGN IN NOW \u2192 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(cartStore).items.length === 0) {
        _push(`<div class="nb-card p-12 text-center space-y-4"><div class="w-16 h-16 bg-[#FFE600] border-[3px] border-[#0F0F0F] shadow-[4px_4px_0px_#0F0F0F] flex items-center justify-center mx-auto"><svg class="w-8 h-8 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg></div><h1 class="font-display text-2xl uppercase">Your Bag Is Empty</h1><p class="text-xs text-neutral-600 max-w-sm mx-auto"> Looks like you haven&#39;t copped any Kessoku Band merch drops yet! </p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "nb-btn-yellow inline-block px-8 py-3 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` EXPLORE MERCH \u2192 `);
            } else {
              return [
                createTextVNode(" EXPLORE MERCH \u2192 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"><div class="lg:col-span-8 space-y-4"><div class="flex items-center justify-between"><h1 class="font-display text-2xl uppercase tracking-tight"> YOUR BAG (${ssrInterpolate(unref(cartStore).totalCount)}) </h1>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "font-mono text-xs font-bold underline hover:text-[#FF5D8F]"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` + ADD MORE MERCH `);
            } else {
              return [
                createTextVNode(" + ADD MORE MERCH ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><!--[-->`);
        ssrRenderList(unref(cartStore).items, (item) => {
          var _a;
          _push(`<div class="nb-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div class="flex items-center gap-4 flex-1 min-w-0">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.product.id}`,
            class: "w-20 h-20 bg-[#F4F3EE] border-[3px] border-[#0F0F0F] p-1 flex-shrink-0 flex items-center justify-center overflow-hidden"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", item.product.image_url)}${ssrRenderAttr("alt", item.product.name)} class="w-full h-full object-cover"${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: item.product.image_url,
                    alt: item.product.name,
                    class: "w-full h-full object-cover",
                    onError: (e) => e.target.src = "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&auto=format&fit=crop&q=80"
                  }, null, 40, ["src", "alt", "onError"])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="min-w-0 space-y-1"><span class="inline-block bg-[#38BDF8] border border-[#0F0F0F] font-mono text-[10px] font-bold uppercase px-1.5 py-0.5">${ssrInterpolate(((_a = item.product.category) == null ? void 0 : _a.name) || "MERCH")}</span>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.product.id}`,
            class: "font-bold text-sm text-[#0F0F0F] hover:underline block truncate"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.product.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.product.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="font-mono text-xs text-neutral-600"> SKU: KB-${ssrInterpolate(String(item.product.id).padStart(3, "0"))} \u2022 ${ssrInterpolate(unref(formatRupiah)(
            item.product.discount_price > 0 ? item.product.discount_price : item.product.price
          ))}</div></div></div><div class="flex items-center justify-between sm:justify-end gap-4"><div class="flex items-center border-[3px] border-[#0F0F0F] bg-white shadow-[2px_2px_0px_#0F0F0F]"><button type="button"${ssrIncludeBooleanAttr(item.quantity <= 1) ? " disabled" : ""} aria-label="Decrease quantity" class="px-3 py-1.5 bg-[#F4F3EE] hover:bg-[#FFE600] border-r-[3px] border-[#0F0F0F] font-mono font-bold text-xs transition-colors disabled:opacity-40"> - </button><span class="w-10 text-center font-mono text-xs font-bold">${ssrInterpolate(item.quantity)}</span><button type="button"${ssrIncludeBooleanAttr(item.quantity >= item.product.stock) ? " disabled" : ""} aria-label="Increase quantity" class="px-3 py-1.5 bg-[#F4F3EE] hover:bg-[#FFE600] border-l-[3px] border-[#0F0F0F] font-mono font-bold text-xs transition-colors disabled:opacity-40"> + </button></div><div class="text-right min-w-[100px]"><span class="font-mono text-sm font-bold block">${ssrInterpolate(unref(formatRupiah)(
            (item.product.discount_price > 0 ? item.product.discount_price : item.product.price) * item.quantity
          ))}</span></div><button type="button" class="w-9 h-9 bg-white hover:bg-[#FF4D4D] border-2 border-[#0F0F0F] shadow-[2px_2px_0px_#0F0F0F] flex items-center justify-center font-bold text-xs transition-colors" title="Remove Item" aria-label="Remove item"> \u2715 </button></div></div>`);
        });
        _push(`<!--]--></div><aside class="lg:col-span-4 nb-card bg-white p-6 space-y-5"><div class="pb-3 border-b-[3px] border-[#0F0F0F] flex items-center justify-between"><h2 class="font-display text-base uppercase">ORDER MANIFEST</h2><span class="nb-sticker bg-[#FF5D8F]">STARRY</span></div><div class="space-y-2.5 font-mono text-xs border-b-[3px] border-dashed border-[#0F0F0F]/40 pb-4"><div class="flex justify-between"><span class="text-neutral-600">TOTAL ITEMS</span><span class="font-bold">${ssrInterpolate(unref(cartStore).totalCount)} PCS</span></div><div class="flex justify-between"><span class="text-neutral-600">MERCH SUBTOTAL</span><span class="font-bold">${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalAmount))}</span></div><div class="flex justify-between"><span class="text-neutral-600">BONUS</span><span class="font-bold text-[#0F0F0F]">CABLE-TIE WRISTBAND</span></div></div><div class="bg-[#FFE600] border-[3px] border-[#0F0F0F] p-4 flex items-center justify-between"><span class="font-display text-xs uppercase">EST. SUBTOTAL</span><span class="font-mono text-xl font-bold">${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalAmount))}</span></div><button type="button" class="nb-btn-yellow w-full py-3.5 text-xs flex items-center justify-center gap-2"><span>CHECKOUT</span><span>\u2192</span></button></aside></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cart-CL-ntSN8.mjs.map
