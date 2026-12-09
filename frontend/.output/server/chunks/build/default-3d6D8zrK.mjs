import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { useSSRContext, defineComponent, mergeProps, unref, ref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr, ssrRenderSlot } from 'vue/server-renderer';
import { Sun, Moon, ChevronDown, X, Search, PackageCheck, Heart, ShoppingBag, User, Package, LayoutDashboard, LogOut } from 'lucide-vue-next';
import { d as useTheme, u as useAuthStore, a as useCartStore, c as useApi, b as useToast } from './server.mjs';
import { u as useWishlistStore } from './wishlist-Bq05Rouh.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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

const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "ThemeToggle",
  __ssrInlineRender: true,
  setup(__props) {
    const { isDark } = useTheme();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        "aria-label": unref(isDark) ? "Switch to Light Mode" : "Switch to Dark Mode",
        title: unref(isDark) ? "Switch to Light Mode" : "Switch to Dark Mode",
        class: "nb-btn-white h-10 px-2.5 sm:px-3 flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold whitespace-nowrap"
      }, _attrs))}>`);
      if (unref(isDark)) {
        _push(ssrRenderComponent(unref(Sun), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Moon), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      }
      _push(`<span class="hidden sm:inline">${ssrInterpolate(unref(isDark) ? "LIGHT" : "DARK")}</span></button>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ThemeToggle.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "TheHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    const wishlistStore = useWishlistStore();
    useApi();
    const searchQuery = ref("");
    const selectedCategory = ref("");
    const categories = ref([]);
    const accountMenuOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: "sticky top-0 z-50 border-b-[3px]",
        style: { "background-color": "var(--bg-canvas)", "border-color": "var(--border-main)" }
      }, _attrs))}><div class="bg-[#FFE600] text-[#0F0F0F] border-b-[3px] border-[#0F0F0F] overflow-hidden py-1.5"><div class="animate-marquee items-center gap-10 text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap"><span>\u2605 KESSOKU BAND LIVE AT STARRY SHIMOKITAZAWA \u2605 OFFICIAL MERCH DROP VOL. 01 \u2605 FREE CABLE-TIE WRISTBAND ON EVERY ORDER \u2605</span><span>\u2605 KESSOKU BAND LIVE AT STARRY SHIMOKITAZAWA \u2605 OFFICIAL MERCH DROP VOL. 01 \u2605 FREE CABLE-TIE WRISTBAND ON EVERY ORDER \u2605</span></div></div><div class="py-3" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3 flex-shrink-0 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="px-2.5 py-1.5 bg-[#FF5D8F] border-[3px] group-hover:bg-[#FFE600] transition-colors" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)" })}"${_scopeId}><span class="font-display text-lg sm:text-xl tracking-tight uppercase block leading-none" style="${ssrRenderStyle({ "color": "#0D0D11" })}"${_scopeId}> KESSOKU//MERCH </span></div><span class="font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block" style="${ssrRenderStyle({ "color": "var(--text-main)" })}"${_scopeId}> STARRY SHIMOKITAZAWA </span>`);
          } else {
            return [
              createVNode("div", {
                class: "px-2.5 py-1.5 bg-[#FF5D8F] border-[3px] group-hover:bg-[#FFE600] transition-colors",
                style: { "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)" }
              }, [
                createVNode("span", {
                  class: "font-display text-lg sm:text-xl tracking-tight uppercase block leading-none",
                  style: { "color": "#0D0D11" }
                }, " KESSOKU//MERCH ")
              ]),
              createVNode("span", {
                class: "font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block",
                style: { "color": "var(--text-main)" }
              }, " STARRY SHIMOKITAZAWA ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex-1 max-w-xl hidden md:block"><form class="flex items-stretch border-[3px] shadow-[4px_4px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}"><div class="relative flex-shrink-0 border-r-[3px]" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><select aria-label="Filter kategori merch" class="bg-transparent text-xs py-2.5 pl-3 pr-8 font-bold uppercase focus:outline-none cursor-pointer appearance-none max-w-[165px] truncate" style="${ssrRenderStyle({ "color": "var(--text-main)" })}"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), "") : ssrLooseEqual(unref(selectedCategory), "")) ? " selected" : ""}>ALL MERCH</option><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<option${ssrRenderAttr("value", String(cat.id))}${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), String(cat.id)) : ssrLooseEqual(unref(selectedCategory), String(cat.id))) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
      });
      _push(`<!--]--></select>`);
      _push(ssrRenderComponent(unref(ChevronDown), {
        class: "w-3.5 h-3.5 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2",
        style: { "color": "var(--text-main)" }
      }, null, _parent));
      _push(`</div><div class="relative flex-1 flex items-center"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Search tees, vinyl LP, picks, STARRY posters..." class="w-full px-3.5 py-2 text-xs font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}">`);
      if (unref(searchQuery)) {
        _push(`<button type="button" aria-label="Clear search" class="p-1 mr-1" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">`);
        _push(ssrRenderComponent(unref(X), { class: "w-3.5 h-3.5" }, null, _parent));
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button type="submit" class="bg-[#FFE600] hover:bg-[#38BDF8] border-l-[3px] px-5 py-2 transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer" style="${ssrRenderStyle({ "color": "#0D0D11", "border-color": "var(--border-main)" })}">`);
      _push(ssrRenderComponent(unref(Search), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      _push(`<span class="hidden lg:inline">FIND</span></button></form></div><div class="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hidden xl:inline-flex items-center gap-1.5 px-3 py-2 border-[3px] text-xs font-bold uppercase tracking-wider transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(PackageCheck), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>Orders</span>`);
          } else {
            return [
              createVNode(unref(PackageCheck), { class: "w-4 h-4" }),
              createVNode("span", null, "Orders")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/wishlist",
        "aria-label": "Wishlist",
        class: "relative w-10 h-10 border-[3px] flex items-center justify-center transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Heart), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
            if (unref(wishlistStore).totalCount > 0) {
              _push2(`<span class="absolute -top-2 -right-2 bg-[#FF5D8F] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight" style="${ssrRenderStyle({ "color": "#0D0D11", "border-color": "var(--border-main)" })}"${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(unref(Heart), { class: "w-4 h-4 stroke-[2.5]" }),
              unref(wishlistStore).totalCount > 0 ? (openBlock(), createBlock("span", {
                key: 0,
                class: "absolute -top-2 -right-2 bg-[#FF5D8F] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight",
                style: { "color": "#0D0D11", "border-color": "var(--border-main)" }
              }, toDisplayString(unref(wishlistStore).totalCount), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        "aria-label": "Shopping Bag",
        class: "relative flex items-center gap-2 px-3 h-10 bg-[#FFE600] border-[3px] hover:bg-[#FFD000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all font-bold text-xs uppercase",
        style: { "color": "#0D0D11", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ShoppingBag), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
            _push2(`<span class="hidden sm:inline"${_scopeId}>BAG</span><span class="font-mono px-1.5 py-0.5 text-[11px] leading-none" style="${ssrRenderStyle({ "background-color": "#0D0D11", "color": "#FFE600" })}"${_scopeId}>${ssrInterpolate(unref(cartStore).totalCount)}</span>`);
          } else {
            return [
              createVNode(unref(ShoppingBag), { class: "w-4 h-4 stroke-[2.5]" }),
              createVNode("span", { class: "hidden sm:inline" }, "BAG"),
              createVNode("span", {
                class: "font-mono px-1.5 py-0.5 text-[11px] leading-none",
                style: { "background-color": "#0D0D11", "color": "#FFE600" }
              }, toDisplayString(unref(cartStore).totalCount), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
      _push(`<div class="relative"><button type="button" class="flex items-center gap-2 px-2.5 h-10 border-[3px] transition-colors text-xs font-bold uppercase" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" })}"><div class="w-6 h-6 flex items-center justify-center font-mono text-xs font-bold" style="${ssrRenderStyle({ "background-color": "#0D0D11", "color": "#FF5D8F" })}">`);
      if (unref(authStore).isAuthenticated && ((_a = unref(authStore).user) == null ? void 0 : _a.name)) {
        _push(`<!--[-->${ssrInterpolate(unref(authStore).user.name.charAt(0).toUpperCase())}<!--]-->`);
      } else {
        _push(ssrRenderComponent(unref(User), { class: "w-3.5 h-3.5" }, null, _parent));
      }
      _push(`</div><span class="hidden lg:inline max-w-[96px] truncate">${ssrInterpolate(unref(authStore).isAuthenticated ? (_b = unref(authStore).user) == null ? void 0 : _b.name : "SIGN IN")}</span>`);
      _push(ssrRenderComponent(unref(ChevronDown), { class: "w-3.5 h-3.5" }, null, _parent));
      _push(`</button>`);
      if (unref(accountMenuOpen)) {
        _push(`<div class="absolute right-0 mt-2 w-60 border-[3px] z-50 text-xs" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "5px 5px 0px var(--shadow-btn)" })}">`);
        if (unref(authStore).isAuthenticated) {
          _push(`<!--[--><div class="px-4 py-3 bg-[#FF5D8F] border-b-[3px] border-[#0F0F0F]"><p class="font-bold text-[#0F0F0F] truncate uppercase">${ssrInterpolate((_c = unref(authStore).user) == null ? void 0 : _c.name)}</p><p class="font-mono text-[11px] text-[#0F0F0F]/85 truncate">${ssrInterpolate((_d = unref(authStore).user) == null ? void 0 : _d.email)}</p></div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/profile",
            onClick: ($event) => accountMenuOpen.value = false,
            class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#38BDF8]/30 font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(User), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>Crew Profile</span>`);
              } else {
                return [
                  createVNode(unref(User), { class: "w-4 h-4" }),
                  createVNode("span", null, "Crew Profile")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/orders",
            onClick: ($event) => accountMenuOpen.value = false,
            class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#38BDF8]/30 font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Package), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>My Orders &amp; Tracking</span>`);
              } else {
                return [
                  createVNode(unref(Package), { class: "w-4 h-4" }),
                  createVNode("span", null, "My Orders & Tracking")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/wishlist",
            onClick: ($event) => accountMenuOpen.value = false,
            class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#FF5D8F]/20 font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Heart), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>Saved Wishlist (${ssrInterpolate(unref(wishlistStore).totalCount)})</span>`);
              } else {
                return [
                  createVNode(unref(Heart), { class: "w-4 h-4" }),
                  createVNode("span", null, "Saved Wishlist (" + toDisplayString(unref(wishlistStore).totalCount) + ")", 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          if (unref(authStore).isAdmin) {
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/admin",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "flex items-center gap-2.5 px-4 py-2.5 bg-[#38BDF8]/20 hover:bg-[#38BDF8] font-bold border-b-2 border-[#0F0F0F]/15 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(LayoutDashboard), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                  _push2(`<span${_scopeId}>STARRY Admin Portal</span>`);
                } else {
                  return [
                    createVNode(unref(LayoutDashboard), { class: "w-4 h-4" }),
                    createVNode("span", null, "STARRY Admin Portal")
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`<button type="button" class="w-full flex items-center gap-2.5 px-4 py-2.5 text-left font-bold text-[#FF4D4D] hover:bg-[#FF4D4D] hover:text-[#0D0D11] transition-colors">`);
          _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
          _push(`<span>Sign Out</span></button><!--]-->`);
        } else {
          _push(`<div class="p-3 space-y-2">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/login",
            onClick: ($event) => accountMenuOpen.value = false,
            class: "nb-btn-yellow w-full py-2 text-center block text-xs"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Sign In `);
              } else {
                return [
                  createTextVNode(" Sign In ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/register",
            onClick: ($event) => accountMenuOpen.value = false,
            class: "nb-btn-white w-full py-2 text-center block text-xs"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Join Fan Club `);
              } else {
                return [
                  createTextVNode(" Join Fan Club ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div><div class="mt-3 px-4 md:hidden"><form class="flex items-stretch border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Search Kessoku Band merch..." class="flex-1 px-3 py-2 text-xs font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}"><button type="submit" class="bg-[#FFE600] border-l-[3px] px-4 py-2 font-bold text-xs uppercase" style="${ssrRenderStyle({ "color": "#0D0D11", "border-color": "var(--border-main)" })}"> FIND </button></form></div></div></header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TheFooter",
  __ssrInlineRender: true,
  setup(__props) {
    useToast();
    const newsletterEmail = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<footer${ssrRenderAttrs(mergeProps({
        class: "mt-16 border-t-[3px] bg-[#0F0F0F] text-[#F4F3EE]",
        style: { "border-color": "var(--border-main)" }
      }, _attrs))}><div class="bg-[#FF5D8F] text-[#0D0D11] border-b-[3px] py-8" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"><div class="md:col-span-5"><span class="nb-sticker bg-[#FFE600] text-[#0F0F0F] mb-2">STARRY DISPATCH</span><h4 class="font-display text-xl sm:text-2xl uppercase tracking-tight"> NEVER MISS A KESSOKU DROP </h4><p class="text-xs font-bold mt-1"> Get notified on Shimokitazawa STARRY gig dates, vinyl pressings, and tour merch restocks. </p></div><div class="md:col-span-7"><form class="flex flex-col sm:flex-row gap-3"><input${ssrRenderAttr("value", unref(newsletterEmail))} type="email" placeholder="Enter your email for tour &amp; drop alerts..." required class="nb-input flex-1"><button type="submit" class="nb-btn-yellow px-6 py-3 text-xs whitespace-nowrap"> JOIN THE LIST \u2192 </button></form></div></div></div><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs"><div class="col-span-2 md:col-span-1 space-y-3"><div class="inline-block bg-[#FF5D8F] text-[#0F0F0F] border-2 border-white px-2.5 py-1 font-display text-lg uppercase"> KESSOKU//BAND </div><p class="text-neutral-300 leading-relaxed font-medium"> Kessoku Band Merch Division \u2014 Shimokitazawa, Tokyo. Official apparel, vinyl pressings, and live house gear. </p><div class="font-mono text-[11px] bg-[#1A1A1A] border-2 border-[#38BDF8] p-3 text-[#38BDF8]"> LIVE HOUSE STARRY // TOKYO </div></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#FFE600] mb-4"> Merch Catalog </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-[#FFE600] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`All Official Merch`);
          } else {
            return [
              createTextVNode("All Official Merch")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?sort=latest",
        class: "hover:text-[#FFE600] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Latest Drops`);
          } else {
            return [
              createTextVNode("Latest Drops")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?sort=popular",
        class: "hover:text-[#FFE600] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Fan Favorites`);
          } else {
            return [
              createTextVNode("Fan Favorites")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/wishlist",
        class: "hover:text-[#FFE600] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Saved Wishlist`);
          } else {
            return [
              createTextVNode("Saved Wishlist")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#FF5D8F] mb-4"> Fan Account </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/profile",
        class: "hover:text-[#FF5D8F] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Crew Profile`);
          } else {
            return [
              createTextVNode("Crew Profile")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "hover:text-[#FF5D8F] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Shopping Bag`);
          } else {
            return [
              createTextVNode("Shopping Bag")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/checkout",
        class: "hover:text-[#FF5D8F] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Checkout`);
          } else {
            return [
              createTextVNode("Checkout")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hover:text-[#FF5D8F] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Order Manifest`);
          } else {
            return [
              createTextVNode("Order Manifest")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#38BDF8] mb-4"> STARRY Records </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "hover:text-[#38BDF8] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Sign In`);
          } else {
            return [
              createTextVNode("Sign In")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/register",
        class: "hover:text-[#38BDF8] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Join Fan Club`);
          } else {
            return [
              createTextVNode("Join Fan Club")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "text-[#FFE600] hover:underline font-bold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`STARRY Admin Portal \u2192`);
          } else {
            return [
              createTextVNode("STARRY Admin Portal \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div></div><div class="border-t-2 py-5" style="${ssrRenderStyle({ "border-color": "#333" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono"><p class="text-neutral-400"> \xA9 2026 <strong class="text-[#FF5D8F]">KESSOKU BAND</strong> / STARRY RECORDS. ALL RIGHTS RESERVED. </p><div class="flex items-center gap-2"><span class="bg-[#FFE600] text-[#0F0F0F] px-2 py-0.5 font-bold">BOCCHI</span><span class="bg-[#FF5D8F] text-[#0F0F0F] px-2 py-0.5 font-bold">NIJIKA</span><span class="bg-[#38BDF8] text-[#0F0F0F] px-2 py-0.5 font-bold">RYO</span><span class="bg-[#FF4D4D] text-[#0F0F0F] px-2 py-0.5 font-bold">KITA</span></div></div></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_TheHeader = _sfc_main$2;
  const _component_TheFooter = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "min-h-screen flex flex-col justify-between",
    style: { "background-color": "var(--bg-canvas)", "color": "var(--text-main)" }
  }, _attrs))}>`);
  _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
  _push(`<main class="flex-1">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { _default as default };
//# sourceMappingURL=default-3d6D8zrK.mjs.map
