import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { _ as _sfc_main$1 } from './ProductCard-D7zyHu7x.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createVNode, unref, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderList } from 'vue/server-renderer';
import { c as useApi, a as useCartStore, u as useAuthStore, b as useToast } from './server.mjs';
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
import './wishlist-Bq05Rouh.mjs';
import 'pinia';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const { formatRupiah } = useFormat();
    useCartStore();
    useAuthStore();
    useToast();
    const products = ref([]);
    const categories = ref([]);
    const activeCategoryId = ref(null);
    const loading = ref(true);
    const headlinerProduct = computed(() => {
      return products.value.find((p) => p.stock > 0 && p.is_flash_sale) || products.value[0] || null;
    });
    const filteredProducts = computed(() => {
      if (activeCategoryId.value === null) {
        return products.value;
      }
      return products.value.filter((p) => p.category_id === activeCategoryId.value);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ProductCard = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "pb-16 space-y-10" }, _attrs))}><section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6"><div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"><div class="lg:col-span-7 nb-card bg-[#FF5D8F] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden"><div class="space-y-4 z-10"><div class="flex flex-wrap items-center gap-2"><span class="nb-sticker bg-[#FFE600] text-[#0F0F0F] -rotate-1"> OFFICIAL BAND MERCH </span><span class="nb-sticker bg-white text-[#0F0F0F]"> SHIMOKITAZAWA STARRY </span></div><h1 class="font-display text-3xl sm:text-5xl xl:text-6xl uppercase tracking-tight leading-[0.95] text-[#0F0F0F]"> KESSOKU//BAND <span class="block bg-white border-[3px] border-[#0F0F0F] shadow-[4px_4px_0px_#0F0F0F] px-3 py-1 mt-2 w-fit"> LIVE DROP VOL. 01 </span></h1><p class="text-sm sm:text-base font-bold text-[#0F0F0F] max-w-xl leading-relaxed bg-[#F4F3EE] border-[3px] border-[#0F0F0F] p-4 shadow-[4px_4px_0px_#0F0F0F]"> Debut album vinyl pressings, heavyweight STARRY stagewear, and signature member guitar picks straight from Shimokitazawa&#39;s basement live house. </p></div><div class="flex flex-wrap items-center gap-4 pt-6 z-10"><a href="#band-merch-catalog" class="nb-btn-yellow px-7 py-3.5 text-xs sm:text-sm inline-flex items-center gap-2"><span>SHOP THE DROP</span><span>\u2193</span></a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "nb-btn-white px-7 py-3.5 text-xs sm:text-sm inline-flex items-center gap-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>FULL CATALOG</span><span${_scopeId}>\u2192</span>`);
          } else {
            return [
              createVNode("span", null, "FULL CATALOG"),
              createVNode("span", null, "\u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="lg:col-span-5 nb-card bg-[#38BDF8] p-6 flex flex-col justify-between"><div class="flex items-center justify-between gap-2 pb-3 border-b-[3px] border-[#0F0F0F]"><span class="nb-sticker bg-[#FFE600] text-[#0F0F0F]"> HEADLINER PIECE </span>`);
      if (unref(headlinerProduct)) {
        _push(`<span class="font-mono text-xs font-bold bg-[#0F0F0F] text-[#FFE600] px-2.5 py-0.5"> SKU: KB-${ssrInterpolate(String(unref(headlinerProduct).id).padStart(3, "0"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(headlinerProduct)) {
        _push(`<div class="my-4 bg-white border-[3px] border-[#0F0F0F] shadow-[4px_4px_0px_#0F0F0F] p-4 cursor-pointer group flex-1 flex flex-col justify-between"><div class="aspect-[4/3] w-full bg-[#F4F3EE] border-2 border-[#0F0F0F] overflow-hidden mb-3"><img${ssrRenderAttr("src", unref(headlinerProduct).image_url)}${ssrRenderAttr("alt", unref(headlinerProduct).name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"></div><div><span class="font-mono text-[10px] font-bold uppercase bg-[#FF5D8F] border border-[#0F0F0F] px-1.5 py-0.5">${ssrInterpolate(((_a = unref(headlinerProduct).category) == null ? void 0 : _a.name) || "LIMITED DROP")}</span><h2 class="font-display text-lg uppercase leading-tight mt-2 group-hover:underline">${ssrInterpolate(unref(headlinerProduct).name)}</h2></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(headlinerProduct)) {
        _push(`<div class="flex items-center justify-between gap-3 pt-1"><div><span class="font-mono text-[10px] font-bold uppercase block">DROP PRICE</span><span class="font-mono text-2xl font-bold text-[#0F0F0F]">${ssrInterpolate(unref(formatRupiah)(
          unref(headlinerProduct).discount_price > 0 ? unref(headlinerProduct).discount_price : unref(headlinerProduct).price
        ))}</span></div><button type="button" class="nb-btn-yellow px-6 py-3 text-xs"> COP NOW \u2192 </button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></section><section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"><div class="grid grid-cols-2 lg:grid-cols-4 gap-4"><div class="nb-card bg-[#FF5D8F] p-4 flex items-center justify-between"><div><span class="font-mono text-[10px] font-bold uppercase block">LEAD GUITAR</span><strong class="font-display text-sm uppercase">HITORI GOTOH</strong></div><span class="nb-sticker bg-white">PINK</span></div><div class="nb-card bg-[#FFE600] p-4 flex items-center justify-between"><div><span class="font-mono text-[10px] font-bold uppercase block">DRUMS / LEADER</span><strong class="font-display text-sm uppercase">NIJIKA IJICHI</strong></div><span class="nb-sticker bg-white">YELLOW</span></div><div class="nb-card bg-[#38BDF8] p-4 flex items-center justify-between"><div><span class="font-mono text-[10px] font-bold uppercase block">BASS GUITAR</span><strong class="font-display text-sm uppercase">RYO YAMADA</strong></div><span class="nb-sticker bg-white">CYAN</span></div><div class="nb-card bg-[#FF4D4D] p-4 flex items-center justify-between"><div><span class="font-mono text-[10px] font-bold uppercase block">VOCALS / GUITAR</span><strong class="font-display text-sm uppercase">IKUYO KITA</strong></div><span class="nb-sticker bg-white">RED</span></div></div></section><section id="band-merch-catalog" class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"><div class="nb-card p-6 sm:p-8"><div class="flex flex-col md:flex-row md:items-center justify-between pb-5 mb-6 border-b-[3px] border-[#0F0F0F] gap-4"><div class="flex items-center gap-3"><span class="w-4 h-8 bg-[#FF5D8F] border-2 border-[#0F0F0F] inline-block"></span><div><h2 class="font-display text-xl sm:text-2xl uppercase tracking-tight"> BAND MERCH CATALOG </h2><p class="font-mono text-[11px] font-bold text-neutral-600"> APPAREL // VINYL // PICKS // STARRY POSTERS </p></div></div><div class="flex flex-wrap items-center gap-2 text-xs font-bold"><button type="button" class="${ssrRenderClass([
        "px-3.5 py-2 border-2 border-[#0F0F0F] uppercase transition-all",
        unref(activeCategoryId) === null ? "bg-[#38BDF8] shadow-[3px_3px_0px_#0F0F0F]" : "bg-[#F4F3EE] hover:bg-[#FFE600]"
      ])}"> All Drops </button><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<button type="button" class="${ssrRenderClass([
          "px-3.5 py-2 border-2 border-[#0F0F0F] uppercase transition-all",
          unref(activeCategoryId) === cat.id ? "bg-[#38BDF8] shadow-[3px_3px_0px_#0F0F0F]" : "bg-[#F4F3EE] hover:bg-[#FFE600]"
        ])}">${ssrInterpolate(cat.name)}</button>`);
      });
      _push(`<!--]--></div></div>`);
      if (unref(loading)) {
        _push(`<div class="py-16 text-center font-mono text-xs font-bold uppercase"> Loading Kessoku Band merch drops... </div>`);
      } else if (unref(filteredProducts).length > 0) {
        _push(`<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"><!--[-->`);
        ssrRenderList(unref(filteredProducts), (product) => {
          _push(ssrRenderComponent(_component_ProductCard, {
            key: product.id,
            product
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="py-14 text-center font-mono text-xs font-bold text-neutral-500"> No merch items found in this category yet. </div>`);
      }
      _push(`<div class="text-center mt-8 pt-6 border-t-[3px] border-dashed border-[#0F0F0F]/30">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "nb-btn-yellow inline-block px-8 py-3 text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` OPEN FULL MERCH ARCHIVE \u2192 `);
          } else {
            return [
              createTextVNode(" OPEN FULL MERCH ARCHIVE \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-QvOWTRz_.mjs.map
