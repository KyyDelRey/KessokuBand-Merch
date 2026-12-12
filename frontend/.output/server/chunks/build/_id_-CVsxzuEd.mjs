import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, computed, ref, mergeProps, withCtx, createTextVNode, unref, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { e as useRoute, c as useApi, a as useCartStore, u as useAuthStore, b as useToast } from './server.mjs';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
import { u as useWishlistStore } from './wishlist-ByMbK-PG.mjs';
import { u as useHead } from './v3-CKQ9g-I0.mjs';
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
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    useRoute();
    useApi();
    const { formatRupiah, calcDiscountPercent } = useFormat();
    useCartStore();
    useAuthStore();
    const wishlistStore = useWishlistStore();
    useToast();
    const isWishlisted = computed(() => {
      return product.value ? wishlistStore.isInWishlist(product.value.id) : false;
    });
    const product = ref(null);
    useHead(() => ({ title: product.value ? `${product.value.name} // CRAYON CASE` : "CRAYON CASE // OFFICIAL MERCH STORE" }));
    const quantity = ref(1);
    const activeTab = ref("desc");
    const selectedImage = ref("");
    const sizeOptions = ["S", "M", "L", "XL"];
    const selectedSize = ref("L");
    const galleryImages = computed(() => {
      if (!product.value) return [];
      return [.../* @__PURE__ */ new Set([product.value.image_url, ...product.value.images || []])].filter(Boolean);
    });
    const discountPercent = computed(() => {
      if (!product.value) return 0;
      return calcDiscountPercent(product.value.price, product.value.discount_price);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 w-full" }, _attrs))}><nav class="flex items-center flex-wrap gap-2 font-mono text-xs font-bold mb-6" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "border-2 px-2.5 py-1 hover:bg-[#6C9CE6] transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)" }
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
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "border-2 px-2.5 py-1 hover:bg-[#7DD3FC] transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` CATALOG `);
          } else {
            return [
              createTextVNode(" CATALOG ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/products?category_id=${(_a = unref(product)) == null ? void 0 : _a.category_id}`,
        class: "bg-[#7DD3FC] border-2 px-2.5 py-1 uppercase",
        style: { "color": "#0F172A", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2, _c2, _d2;
          if (_push2) {
            _push2(`${ssrInterpolate(((_b2 = (_a2 = unref(product)) == null ? void 0 : _a2.category) == null ? void 0 : _b2.name) || "MERCH")}`);
          } else {
            return [
              createTextVNode(toDisplayString(((_d2 = (_c2 = unref(product)) == null ? void 0 : _c2.category) == null ? void 0 : _d2.name) || "MERCH"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span><span class="min-w-0 truncate max-w-full sm:max-w-xs uppercase">${ssrInterpolate((_b = unref(product)) == null ? void 0 : _b.name)}</span></nav>`);
      if (unref(product)) {
        _push(`<div class="nb-card p-4 sm:p-6 md:p-8"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8"><div class="lg:col-span-6 min-w-0 flex flex-col-reverse sm:flex-row gap-4"><div class="flex sm:flex-col gap-3 flex-shrink-0 max-w-full overflow-x-auto sm:overflow-visible pb-1 sm:pb-0"><!--[-->`);
        ssrRenderList(unref(galleryImages), (img, idx) => {
          _push(`<button type="button"${ssrRenderAttr("aria-label", `View product photo ${idx + 1}`)}${ssrRenderAttr("aria-pressed", (unref(selectedImage) || unref(product).image_url) === img)} class="${ssrRenderClass([
            "w-16 h-16 sm:w-20 sm:h-20 shrink-0 border-[3px] border-[var(--border-main)] p-1 bg-[var(--bg-muted)] overflow-hidden transition-all flex items-center justify-center",
            unref(selectedImage) === img ? "bg-[#6C9CE6] shadow-[3px_3px_0px_#0F172A]" : "opacity-75 hover:opacity-100"
          ])}"><img${ssrRenderAttr("src", img)}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-cover"></button>`);
        });
        _push(`<!--]--></div><div class="w-full sm:w-auto sm:flex-1 min-w-0 border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)] bg-[var(--bg-muted)] flex items-center justify-center relative group aspect-[4/5] max-h-[520px] overflow-hidden">`);
        if (unref(product).stock <= 0) {
          _push(`<span class="nb-sticker bg-[#FDA4AF] text-[#0F172A] absolute top-4 left-4 -rotate-2 z-10"> SOLD OUT </span>`);
        } else if (unref(discountPercent) > 0) {
          _push(`<span class="nb-sticker bg-[#FDA4AF] text-[#0F172A] absolute top-4 left-4 -rotate-2 z-10"> -${ssrInterpolate(unref(discountPercent))}% DROP </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<img${ssrRenderAttr("src", unref(selectedImage) || unref(product).image_url)}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"></div></div><div class="lg:col-span-6 min-w-0 flex flex-col justify-between"><div class="space-y-4"><div class="flex items-center gap-2 flex-wrap"><span class="nb-sticker bg-[#FDA4AF] text-[#0F172A]">${ssrInterpolate(((_c = unref(product).category) == null ? void 0 : _c.name) || "OFFICIAL MERCH")}</span><span class="font-mono text-xs font-bold bg-[#0F172A] text-[#6C9CE6] px-2.5 py-0.5"> SKU: CC-${ssrInterpolate(String(unref(product).id).padStart(3, "0"))}</span></div><h1 class="font-display text-2xl sm:text-3xl text-[var(--text-main)] break-words leading-tight uppercase">${ssrInterpolate(unref(product).name)}</h1><div class="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs font-bold"><div class="flex"><!--[-->`);
        ssrRenderList(5, (i) => {
          _push(`<svg class="w-4 h-4 fill-[#6C9CE6] stroke-[#0F172A] stroke-[1.5]" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
        });
        _push(`<!--]--></div><span>(${ssrInterpolate((unref(product).sold_count || 1) * 2)} REVIEWS)</span><span>\u2022</span><span>${ssrInterpolate(unref(product).sold_count || 0)} SOLD</span></div><div class="bg-[#6C9CE6] border-[3px] p-4 flex items-baseline gap-3 flex-wrap" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)", "color": "#0F172A" })}"><span class="font-mono text-2xl sm:text-3xl break-words font-bold">${ssrInterpolate(unref(formatRupiah)(
          unref(product).discount_price > 0 ? unref(product).discount_price : unref(product).price
        ))}</span>`);
        if (unref(product).discount_price > 0 && unref(product).price > unref(product).discount_price) {
          _push(`<span class="font-mono text-base line-through" style="${ssrRenderStyle({ "opacity": "0.6" })}">${ssrInterpolate(unref(formatRupiah)(unref(product).price))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="pt-1"><div class="flex flex-wrap items-center justify-between gap-2 mb-2"><span class="font-mono text-xs font-bold uppercase" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">SELECT SIZE / EDITION</span><span class="font-mono text-[11px] font-bold border px-2 py-0.5" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> SELECTED: ${ssrInterpolate(unref(selectedSize))}</span></div><div class="grid grid-cols-4 gap-2.5"><!--[-->`);
        ssrRenderList(sizeOptions, (size) => {
          _push(`<button type="button" class="${ssrRenderClass([
            "min-h-11 py-2.5 border-[3px] font-mono text-xs font-bold uppercase transition-all",
            unref(selectedSize) === size ? "bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#6C9CE6] hover:text-[#0F172A]"
          ])}" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}">${ssrInterpolate(size)}</button>`);
        });
        _push(`<!--]--></div></div><div class="py-3 border-t-2 border-b-2 border-dashed text-xs font-medium space-y-2" style="${ssrRenderStyle({ "border-color": "var(--border-soft)", "color": "var(--text-main)" })}"><p class="flex items-center gap-2"><span class="w-2.5 h-2.5 bg-[#6C9CE6] border border-[#0F172A] inline-block"></span><span>Official Crayon Case // Merch Archive Release.</span></p><p class="flex items-center gap-2"><span class="w-2.5 h-2.5 bg-[#6C9CE6] border border-[#0F172A] inline-block"></span><span>Limited physical releases, apparel and art collectibles.</span></p><p class="flex items-center gap-2"><span class="w-2.5 h-2.5 bg-[#7DD3FC] border border-[#0F172A] inline-block"></span><span>Dispatched by Crayon Case Merch Division.</span></p></div><div class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold [&amp;&gt;span:not(:first-child)]:text-[#0F172A]"><span>STOCK STATUS: </span>`);
        if (unref(product).stock > 10) {
          _push(`<span class="bg-[#86EFAC] border-2 border-[#0F172A] px-2 py-0.5"> IN STOCK (${ssrInterpolate(unref(product).stock)} PCS) </span>`);
        } else if (unref(product).stock > 0) {
          _push(`<span class="bg-[#FDA4AF] border-2 border-[#0F172A] px-2 py-0.5"> LOW STOCK (${ssrInterpolate(unref(product).stock)} LEFT) </span>`);
        } else {
          _push(`<span class="bg-[#FDA4AF] border-2 border-[#0F172A] px-2 py-0.5"> SOLD OUT </span>`);
        }
        _push(`</div><div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2"><div class="flex self-start items-center border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}"><button type="button" aria-label="Decrease quantity" class="min-w-11 min-h-11 px-4 py-2.5 hover:bg-[#6C9CE6] border-r-[3px] font-mono font-bold transition-colors" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> - </button><input${ssrRenderAttr("value", unref(quantity))} type="number" min="1"${ssrRenderAttr("max", unref(product).stock)} aria-label="Quantity" class="w-16 min-h-11 text-center py-2.5 font-mono text-sm font-bold focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}"><button type="button" aria-label="Increase quantity" class="min-w-11 min-h-11 px-4 py-2.5 hover:bg-[#6C9CE6] border-l-[3px] font-mono font-bold transition-colors" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> + </button></div><button type="button"${ssrIncludeBooleanAttr(unref(product).stock <= 0) ? " disabled" : ""} class="nb-btn-yellow min-h-11 w-full sm:w-auto px-8 py-3 text-xs flex items-center justify-center gap-2"><span>${ssrInterpolate(unref(product).stock <= 0 ? "SOLD OUT" : "ADD TO BAG")}</span></button></div><div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"><button type="button" class="${ssrRenderClass([unref(isWishlisted) ? "bg-[#6C9CE6] text-[#0F172A]" : "", "nb-btn-white px-4 py-2 text-xs flex items-center gap-1.5"])}"><span>${ssrInterpolate(unref(isWishlisted) ? "\u2665 IN WISHLIST" : "\u2661 SAVE TO WISHLIST")}</span></button><button type="button" class="nb-btn-white px-4 py-2 text-xs"> SHARE LINK </button></div></div></div></div><div class="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t-2 border-dashed border-[var(--border-main)]"><div class="flex flex-wrap items-center gap-2 mb-6"><button type="button" class="${ssrRenderClass([
          "min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors",
          unref(activeTab) === "desc" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]"
        ])}"> Description </button><button type="button" class="${ssrRenderClass([
          "min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors",
          unref(activeTab) === "info" ? "bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]"
        ])}"> Specs &amp; Sizing </button><button type="button" class="${ssrRenderClass([
          "min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors",
          unref(activeTab) === "reviews" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]"
        ])}"> Fan Reviews (${ssrInterpolate((unref(product).sold_count || 1) * 2)}) </button></div><div class="bg-[var(--bg-muted)] text-[var(--text-main)] border-[3px] border-[var(--border-main)] p-3 sm:p-6 text-xs break-words leading-relaxed">`);
        if (unref(activeTab) === "desc") {
          _push(`<div class="space-y-3"><p class="text-sm font-bold text-[var(--text-main)]">${ssrInterpolate(unref(product).description || "Official Crayon Case // Merch Archive release.")}</p><p class="text-[var(--text-muted)]"> Part of the official Crayon Case physical, apparel and art collection. </p></div>`);
        } else if (unref(activeTab) === "info") {
          _push(`<div class="nb-table-scroll"><table class="w-full max-w-lg border-collapse font-mono text-xs"><tbody><tr class="border-b-2 border-[#0F172A]/20"><td class="py-2 pr-3 font-bold w-28 sm:w-40">SKU</td><td class="py-2"> CC-${ssrInterpolate(String(unref(product).id).padStart(3, "0"))}</td></tr><tr class="border-b-2 border-[#0F172A]/20"><td class="py-2 font-bold">SELECTED SIZE</td><td class="py-2">${ssrInterpolate(unref(selectedSize))}</td></tr><tr class="border-b-2 border-[#0F172A]/20"><td class="py-2 font-bold">CATEGORY</td><td class="py-2">${ssrInterpolate(((_d = unref(product).category) == null ? void 0 : _d.name) || "MERCH")}</td></tr><tr><td class="py-2 font-bold">LABEL</td><td class="py-2">CRAYON CASE // OFFICIAL MERCH</td></tr></tbody></table></div>`);
        } else if (unref(activeTab) === "reviews") {
          _push(`<div class="space-y-4"><div class="bg-[var(--bg-surface)] text-[var(--text-main)] border-[3px] border-[var(--border-main)] p-3 sm:p-4 space-y-2"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex min-w-0 items-center gap-2.5"><div class="w-8 h-8 shrink-0 bg-[#6C9CE6] border-2 border-[#0F172A] text-[#0F172A] flex items-center justify-center font-mono font-bold text-xs"> K </div><div><strong class="block uppercase">Crayon Case Crew</strong><span class="font-mono text-[10px] text-neutral-500">CRAYON CASE COMMUNITY</span></div></div><span class="nb-sticker bg-[#FDE047]">\u2605 5.0</span></div><p class="text-xs font-medium"> Physical releases, wearable artwork, and little collectibles \u2014 made for the Crayon Case community. </p></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-CVsxzuEd.mjs.map
