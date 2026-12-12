import { _ as __nuxt_component_0$1 } from './nuxt-link-BP3Ohwlv.mjs';
import { useSSRContext, defineComponent, mergeProps, unref, ref, withCtx, createVNode, createTextVNode, openBlock, createBlock, toDisplayString, createCommentVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderAttr, ssrRenderSlot } from 'vue/server-renderer';
import { Sun, Moon, ChevronDown, X, Search, PackageCheck, Heart, ShoppingBag, User, Package, LayoutDashboard, LogOut } from 'lucide-vue-next';
import { d as useTheme, u as useAuthStore, a as useCartStore, c as useApi, b as useToast } from './server.mjs';
import { u as useWishlistStore } from './wishlist-ByMbK-PG.mjs';
import { u as useMobileDrawer } from './useMobileDrawer-BrXrsuZp.mjs';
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
    const {
      isOpen: mobileMenuOpen,
      close: closeMobileMenu
    } = useMobileDrawer();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: "sticky top-0 z-50 border-b-[3px]",
        style: { "background-color": "var(--bg-canvas)", "border-color": "var(--border-main)" }
      }, _attrs))} data-v-3194de6e><div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] border-[#0F172A] overflow-hidden py-1.5" data-v-3194de6e><div class="animate-marquee items-center gap-10 text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap" data-v-3194de6e><span data-v-3194de6e>\u2605 CRAYON CASE // OFFICIAL MERCH ARCHIVE \u2605 LIMITED PHYSICAL &amp; APPAREL DROP VOL. 01 \u2605 MUSIC / ART / INDEPENDENT SPIRIT \u2605</span><span data-v-3194de6e>\u2605 CRAYON CASE // OFFICIAL MERCH ARCHIVE \u2605 LIMITED PHYSICAL &amp; APPAREL DROP VOL. 01 \u2605 MUSIC / ART / INDEPENDENT SPIRIT \u2605</span></div></div><div class="py-3" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)" })}" data-v-3194de6e><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-2 md:gap-4" data-v-3194de6e>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3 flex-shrink-0 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="px-2 py-1.5 sm:px-2.5 bg-[#6C9CE6] border-2 md:border-[3px] group-hover:bg-[#6C9CE6] transition-colors" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "var(--button-shadow-size) var(--button-shadow-size) 0 var(--shadow-btn)" })}" data-v-3194de6e${_scopeId}><span class="font-display text-base sm:text-xl tracking-tight uppercase block leading-none" style="${ssrRenderStyle({ "color": "#0F172A" })}" data-v-3194de6e${_scopeId}> CRAYON<span class="block sm:inline" data-v-3194de6e${_scopeId}>//CASE</span></span></div><span class="font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-3194de6e${_scopeId}> OFFICIAL MERCH STORE </span>`);
          } else {
            return [
              createVNode("div", {
                class: "px-2 py-1.5 sm:px-2.5 bg-[#6C9CE6] border-2 md:border-[3px] group-hover:bg-[#6C9CE6] transition-colors",
                style: { "border-color": "var(--border-main)", "box-shadow": "var(--button-shadow-size) var(--button-shadow-size) 0 var(--shadow-btn)" }
              }, [
                createVNode("span", {
                  class: "font-display text-base sm:text-xl tracking-tight uppercase block leading-none",
                  style: { "color": "#0F172A" }
                }, [
                  createTextVNode(" CRAYON"),
                  createVNode("span", { class: "block sm:inline" }, "//CASE")
                ])
              ]),
              createVNode("span", {
                class: "font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block",
                style: { "color": "var(--text-main)" }
              }, " OFFICIAL MERCH STORE ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="header-search flex-1 min-w-0 max-w-xl hidden md:block" data-v-3194de6e><form class="flex items-stretch border-[3px] shadow-[4px_4px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}" data-v-3194de6e><div class="header-search-category relative flex-shrink-0 border-r-[3px]" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}" data-v-3194de6e><select aria-label="Filter kategori merch" class="bg-transparent text-xs py-2.5 pl-3 pr-8 font-bold uppercase focus:outline-none cursor-pointer appearance-none max-w-[110px] lg:max-w-[165px] truncate" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-3194de6e><option value="" data-v-3194de6e${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), "") : ssrLooseEqual(unref(selectedCategory), "")) ? " selected" : ""}>ALL MERCH</option><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<option${ssrRenderAttr("value", String(cat.id))} data-v-3194de6e${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), String(cat.id)) : ssrLooseEqual(unref(selectedCategory), String(cat.id))) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
      });
      _push(`<!--]--></select>`);
      _push(ssrRenderComponent(unref(ChevronDown), {
        class: "w-3.5 h-3.5 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2",
        style: { "color": "var(--text-main)" }
      }, null, _parent));
      _push(`</div><div class="relative flex-1 min-w-0 flex items-center" data-v-3194de6e><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Search tees, cassette, CD, postcards..." class="w-full min-w-0 px-3.5 py-2 text-xs font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}" data-v-3194de6e>`);
      if (unref(searchQuery)) {
        _push(`<button type="button" aria-label="Clear search" class="p-1 mr-1" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-3194de6e>`);
        _push(ssrRenderComponent(unref(X), { class: "w-3.5 h-3.5" }, null, _parent));
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button type="submit" class="bg-[#6C9CE6] hover:bg-[#7DD3FC] border-l-[3px] px-3 lg:px-5 py-2 transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-3194de6e>`);
      _push(ssrRenderComponent(unref(Search), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      _push(`<span class="hidden lg:inline" data-v-3194de6e>FIND</span></button></form></div><div class="flex items-center gap-2 md:gap-2.5 lg:gap-3 flex-shrink-0" data-v-3194de6e>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hidden xl:inline-flex items-center gap-1.5 px-3 py-2 border-[3px] text-xs font-bold uppercase tracking-wider transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(PackageCheck), { class: "w-4 h-4" }, null, _parent2, _scopeId));
            _push2(`<span data-v-3194de6e${_scopeId}>Orders</span>`);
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
        class: "relative w-10 h-10 border-[3px] hidden md:flex items-center justify-center transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Heart), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
            if (unref(wishlistStore).totalCount > 0) {
              _push2(`<span class="absolute -top-2 -right-2 bg-[#6C9CE6] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-3194de6e${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(unref(Heart), { class: "w-4 h-4 stroke-[2.5]" }),
              unref(wishlistStore).totalCount > 0 ? (openBlock(), createBlock("span", {
                key: 0,
                class: "absolute -top-2 -right-2 bg-[#6C9CE6] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight",
                style: { "color": "#0F172A", "border-color": "var(--border-main)" }
              }, toDisplayString(unref(wishlistStore).totalCount), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        "aria-label": "Shopping Bag",
        class: "nb-btn-yellow relative flex items-center gap-1.5 md:gap-2 px-2 md:px-3 h-11 md:h-10 font-bold text-[11px] md:text-xs uppercase"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ShoppingBag), { class: "hidden sm:block w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
            _push2(`<span data-v-3194de6e${_scopeId}>BAG</span><span class="font-mono px-1.5 py-0.5 text-[11px] leading-none" style="${ssrRenderStyle({ "background-color": "#0F172A", "color": "#6C9CE6" })}" data-v-3194de6e${_scopeId}>${ssrInterpolate(unref(cartStore).totalCount)}</span>`);
          } else {
            return [
              createVNode(unref(ShoppingBag), { class: "hidden sm:block w-4 h-4 stroke-[2.5]" }),
              createVNode("span", null, "BAG"),
              createVNode("span", {
                class: "font-mono px-1.5 py-0.5 text-[11px] leading-none",
                style: { "background-color": "#0F172A", "color": "#6C9CE6" }
              }, toDisplayString(unref(cartStore).totalCount), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="hidden md:block" data-v-3194de6e>`);
      _push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
      _push(`</div><button type="button" class="nb-btn-white md:hidden px-2.5 py-2 text-[11px] whitespace-nowrap" aria-controls="store-mobile-menu"${ssrRenderAttr("aria-expanded", unref(mobileMenuOpen))} data-v-3194de6e> \u2630 MENU </button><div class="relative hidden md:block" data-v-3194de6e><button type="button" class="flex items-center gap-2 px-2.5 h-10 border-[3px] transition-colors text-xs font-bold uppercase" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" })}" data-v-3194de6e><div class="w-6 h-6 flex items-center justify-center font-mono text-xs font-bold" style="${ssrRenderStyle({ "background-color": "#0F172A", "color": "#6C9CE6" })}" data-v-3194de6e>`);
      if (unref(authStore).isAuthenticated && ((_a = unref(authStore).user) == null ? void 0 : _a.name)) {
        _push(`<!--[-->${ssrInterpolate(unref(authStore).user.name.charAt(0).toUpperCase())}<!--]-->`);
      } else {
        _push(ssrRenderComponent(unref(User), { class: "w-3.5 h-3.5" }, null, _parent));
      }
      _push(`</div><span class="hidden lg:inline max-w-[96px] truncate" data-v-3194de6e>${ssrInterpolate(unref(authStore).isAuthenticated ? (_b = unref(authStore).user) == null ? void 0 : _b.name : "SIGN IN")}</span>`);
      _push(ssrRenderComponent(unref(ChevronDown), { class: "w-3.5 h-3.5" }, null, _parent));
      _push(`</button>`);
      if (unref(accountMenuOpen)) {
        _push(`<div class="absolute right-0 mt-2 w-60 border-[3px] z-50 text-xs" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "5px 5px 0px var(--shadow-btn)" })}" data-v-3194de6e>`);
        if (unref(authStore).isAuthenticated) {
          _push(`<!--[--><div class="px-4 py-3 bg-[#6C9CE6] border-b-[3px] border-[#0F172A]" data-v-3194de6e><p class="font-bold text-[#0F172A] truncate uppercase" data-v-3194de6e>${ssrInterpolate((_c = unref(authStore).user) == null ? void 0 : _c.name)}</p><p class="font-mono text-[11px] text-[#0F172A]/85 truncate" data-v-3194de6e>${ssrInterpolate((_d = unref(authStore).user) == null ? void 0 : _d.email)}</p></div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/profile",
            onClick: ($event) => accountMenuOpen.value = false,
            class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#7DD3FC]/30 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(User), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`<span data-v-3194de6e${_scopeId}>Crew Profile</span>`);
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
            class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#7DD3FC]/30 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Package), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`<span data-v-3194de6e${_scopeId}>My Orders &amp; Tracking</span>`);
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
            class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#6C9CE6]/20 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Heart), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`<span data-v-3194de6e${_scopeId}>Saved Wishlist (${ssrInterpolate(unref(wishlistStore).totalCount)})</span>`);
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
              class: "flex items-center gap-2.5 px-4 py-2.5 bg-[#7DD3FC]/20 hover:bg-[#7DD3FC] font-bold border-b-2 border-[#0F172A]/15 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(LayoutDashboard), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                  _push2(`<span data-v-3194de6e${_scopeId}>Crayon Case Admin Portal</span>`);
                } else {
                  return [
                    createVNode(unref(LayoutDashboard), { class: "w-4 h-4" }),
                    createVNode("span", null, "Crayon Case Admin Portal")
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`<button type="button" class="w-full flex items-center gap-2.5 px-4 py-2.5 text-left font-bold text-[#FDA4AF] hover:bg-[#FDA4AF] hover:text-[#0F172A] transition-colors" data-v-3194de6e>`);
          _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
          _push(`<span data-v-3194de6e>Sign Out</span></button><!--]-->`);
        } else {
          _push(`<div class="p-3 space-y-2" data-v-3194de6e>`);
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
      _push(`</div></div></div></div>`);
      if (unref(mobileMenuOpen)) {
        _push(`<div class="fixed inset-0 z-[70] bg-[#0F172A]/70 p-3 sm:p-6 md:hidden" data-v-3194de6e><section id="store-mobile-menu" role="dialog" aria-modal="true" aria-labelledby="store-menu-title" tabindex="-1" class="nb-card nb-modal-panel w-full p-4 space-y-5 focus:outline-none" data-v-3194de6e><div class="flex items-center justify-between gap-3 border-b-2 border-[var(--border-main)] pb-3" data-v-3194de6e><h2 id="store-menu-title" class="font-display text-base uppercase" data-v-3194de6e>CRAYON CASE // MENU</h2><button type="button" class="nb-btn-white w-11 h-11 shrink-0" aria-label="Close menu" data-v-3194de6e>\u2715</button></div><form class="flex items-stretch border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}" data-v-3194de6e><input${ssrRenderAttr("value", unref(searchQuery))} type="search" aria-label="Search Crayon Case merch" placeholder="Search Crayon Case merch..." class="flex-1 min-w-0 min-h-11 px-3 py-2 text-sm font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}" data-v-3194de6e><button type="submit" class="shrink-0 bg-[#6C9CE6] border-l-[3px] px-4 py-2 font-bold text-xs uppercase" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-3194de6e> FIND </button></form><nav aria-label="Mobile store navigation" class="grid gap-2 text-xs font-bold uppercase" data-v-3194de6e>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/#band-merch-catalog",
          class: "nb-btn-white flex items-center px-3 py-3",
          onClick: unref(closeMobileMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Featured Drop`);
            } else {
              return [
                createTextVNode("Featured Drop")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "nb-btn-white flex items-center px-3 py-3",
          onClick: unref(closeMobileMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`All Catalog`);
            } else {
              return [
                createTextVNode("All Catalog")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/wishlist",
          class: "nb-btn-white flex flex-wrap items-center justify-between gap-2 px-3 py-3",
          onClick: unref(closeMobileMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span data-v-3194de6e${_scopeId}>Saved Wishlist</span><span class="font-mono" data-v-3194de6e${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span>`);
            } else {
              return [
                createVNode("span", null, "Saved Wishlist"),
                createVNode("span", { class: "font-mono" }, toDisplayString(unref(wishlistStore).totalCount), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          class: "nb-btn-white flex items-center px-3 py-3",
          onClick: unref(closeMobileMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`My Orders &amp; Tracking`);
            } else {
              return [
                createTextVNode("My Orders & Tracking")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</nav><div class="border-t-2 border-[var(--border-main)] pt-4 space-y-3" data-v-3194de6e>`);
        _push(ssrRenderComponent(_sfc_main$3, { class: "w-full" }, null, _parent));
        if (unref(authStore).isAuthenticated) {
          _push(`<!--[--><p class="font-mono text-xs break-words" data-v-3194de6e>${ssrInterpolate((_e = unref(authStore).user) == null ? void 0 : _e.name)}</p>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/profile",
            class: "nb-btn-white flex items-center gap-2 px-3 py-3 text-xs",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(User), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`Profile`);
              } else {
                return [
                  createVNode(unref(User), { class: "w-4 h-4" }),
                  createTextVNode("Profile")
                ];
              }
            }),
            _: 1
          }, _parent));
          if (unref(authStore).isAdmin) {
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/admin",
              class: "nb-btn-cyan flex items-center px-3 py-3 text-xs",
              onClick: unref(closeMobileMenu)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`Crayon Case Admin Portal`);
                } else {
                  return [
                    createTextVNode("Crayon Case Admin Portal")
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`<button type="button" class="nb-btn-white flex items-center justify-center gap-2 w-full px-3 py-3 text-xs !text-[#FDA4AF] hover:!bg-[#FDA4AF] hover:!text-[#0F172A]" data-v-3194de6e>`);
          _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
          _push(`Sign Out</button><!--]-->`);
        } else {
          _push(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-3" data-v-3194de6e>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/login",
            class: "nb-btn-yellow flex items-center justify-center px-3 py-3 text-xs",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Login`);
              } else {
                return [
                  createTextVNode("Login")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/register",
            class: "nb-btn-white flex items-center justify-center px-3 py-3 text-xs",
            onClick: unref(closeMobileMenu)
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
          _push(`</div>`);
        }
        _push(`</div></section></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-3194de6e"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TheFooter",
  __ssrInlineRender: true,
  setup(__props) {
    useToast();
    const newsletterEmail = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<footer${ssrRenderAttrs(mergeProps({
        class: "mt-16 border-t-[3px] bg-[#0F172A] text-[#F1F5F9]",
        style: { "border-color": "var(--border-main)" }
      }, _attrs))}><div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] py-8" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"><div class="md:col-span-5 min-w-0"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-2">CRAYON CASE DISPATCH</span><h4 class="font-display text-xl sm:text-2xl uppercase tracking-tight"> NEVER MISS A CRAYON CASE DROP </h4><p class="text-xs font-bold mt-1"> Get notified about Crayon Case live dates, physical releases, and official merch restocks. </p></div><div class="md:col-span-7 min-w-0"><form class="flex flex-col sm:flex-row gap-3"><input${ssrRenderAttr("value", unref(newsletterEmail))} type="email" placeholder="Enter your email for tour &amp; drop alerts..." required class="nb-input flex-1"><button type="submit" class="nb-btn-yellow px-6 py-3 text-xs whitespace-nowrap"> JOIN THE LIST \u2192 </button></form></div></div></div><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-xs [&amp;&gt;div]:min-w-0"><div class="col-span-2 md:col-span-1 space-y-3"><div class="inline-block bg-[#6C9CE6] text-[#0F172A] border-2 border-white px-2.5 py-1 font-display text-lg uppercase"> CRAYON//CASE </div><p class="text-neutral-300 leading-relaxed font-medium"> Crayon Case Merch Division \u2014 Indonesia. Official indie / alternative apparel, physical releases, and art collectibles. </p><div class="font-mono text-[11px] bg-[#141C27] border-2 border-[#7DD3FC] p-3 text-[#7DD3FC]"><a href="mailto:hello@crayoncase.id">hello@crayoncase.id</a></div></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"> Merch Catalog </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-[#6C9CE6] transition-colors"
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
        class: "hover:text-[#6C9CE6] transition-colors"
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
        class: "hover:text-[#6C9CE6] transition-colors"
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
        class: "hover:text-[#6C9CE6] transition-colors"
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
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"> Fan Account </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/profile",
        class: "hover:text-[#6C9CE6] transition-colors"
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
        class: "hover:text-[#6C9CE6] transition-colors"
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
        class: "hover:text-[#6C9CE6] transition-colors"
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
        class: "hover:text-[#6C9CE6] transition-colors"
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
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#7DD3FC] mb-4"> Crayon Case </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "hover:text-[#7DD3FC] transition-colors"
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
        class: "hover:text-[#7DD3FC] transition-colors"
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
        class: "text-[#6C9CE6] hover:underline font-bold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Crayon Case Admin Portal \u2192`);
          } else {
            return [
              createTextVNode("Crayon Case Admin Portal \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div></div><div class="border-t-2 py-5" style="${ssrRenderStyle({ "border-color": "#333" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono"><p class="text-neutral-400"> \xA9 2026 <strong class="text-[#6C9CE6]">CRAYON CASE</strong>. ALL RIGHTS RESERVED. </p><div class="flex flex-wrap items-center justify-center gap-2"><span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold">APPAREL</span><span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold">PHYSICAL</span><span class="bg-[#7DD3FC] text-[#0F172A] px-2 py-0.5 font-bold">ART</span><span class="bg-[#FDA4AF] text-[#0F172A] px-2 py-0.5 font-bold">MUSIC</span></div></div></div></footer>`);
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
  const _component_TheHeader = __nuxt_component_0;
  const _component_TheFooter = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "min-h-screen min-w-0 flex flex-col justify-between",
    style: { "background-color": "var(--bg-canvas)", "color": "var(--text-main)" }
  }, _attrs))}>`);
  _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
  _push(`<main class="flex-1 min-w-0">`);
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
//# sourceMappingURL=default-DiGxtxkX.mjs.map
