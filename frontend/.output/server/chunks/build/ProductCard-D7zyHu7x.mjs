import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
import { a as useCartStore, u as useAuthStore, b as useToast } from './server.mjs';
import { u as useWishlistStore } from './wishlist-Bq05Rouh.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ProductCard",
  __ssrInlineRender: true,
  props: {
    product: {}
  },
  setup(__props) {
    const props = __props;
    const { formatRupiah, calcDiscountPercent } = useFormat();
    useCartStore();
    useAuthStore();
    const wishlistStore = useWishlistStore();
    useToast();
    const isWishlisted = computed(() => {
      return wishlistStore.isInWishlist(props.product.id);
    });
    const isOutOfStock = computed(() => {
      return props.product.stock <= 0;
    });
    const currentPrice = computed(() => {
      if (props.product.discount_price > 0 && props.product.discount_price < props.product.price) {
        return props.product.discount_price;
      }
      return props.product.price;
    });
    const discountPercent = computed(() => {
      return calcDiscountPercent(props.product.price, props.product.discount_price);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "nb-card-hover flex flex-col justify-between overflow-hidden cursor-pointer group p-3.5 relative" }, _attrs))}><div class="flex items-center justify-between gap-2 mb-2.5 z-10">`);
      if (unref(isOutOfStock)) {
        _push(`<span class="nb-sticker bg-[#FF4D4D] text-[#0F0F0F] -rotate-2"> SOLD OUT </span>`);
      } else if (unref(discountPercent) > 0) {
        _push(`<span class="nb-sticker bg-[#FF4D4D] text-[#0F0F0F] -rotate-2"> -${ssrInterpolate(unref(discountPercent))}% </span>`);
      } else {
        _push(`<span class="nb-sticker bg-[#FF5D8F] text-[#0F0F0F] -rotate-1"> LIMITED DROP </span>`);
      }
      _push(`<button type="button" class="${ssrRenderClass([
        unref(isWishlisted) ? "bg-[#FF5D8F] text-[#0F0F0F]" : "bg-white text-[#0F0F0F] hover:bg-[#FFE600]",
        "w-8 h-8 flex items-center justify-center border-2 border-[#0F0F0F] shadow-[2px_2px_0px_#0F0F0F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
      ])}"${ssrRenderAttr("title", unref(isWishlisted) ? "Remove from Wishlist" : "Add to Wishlist")}${ssrRenderAttr("aria-label", unref(isWishlisted) ? "Remove from Wishlist" : "Add to Wishlist")}><svg class="${ssrRenderClass([unref(isWishlisted) ? "fill-[#0F0F0F]" : "fill-none stroke-current", "w-4 h-4"])}" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg></button></div><div class="relative w-full aspect-[4/5] bg-[#F4F3EE] border-[3px] border-[#0F0F0F] overflow-hidden flex items-center justify-center mb-3"><img${ssrRenderAttr("src", __props.product.image_url)}${ssrRenderAttr("alt", __props.product.name)} class="${ssrRenderClass([{ "grayscale opacity-70": unref(isOutOfStock) }, "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"])}" loading="lazy">`);
      if (!unref(isOutOfStock) && __props.product.stock <= 10) {
        _push(`<span class="absolute bottom-2 left-2 bg-[#FF4D4D] text-[#0F0F0F] border-2 border-[#0F0F0F] font-mono text-[10px] font-bold px-2 py-0.5 uppercase"> LOW STOCK: ${ssrInterpolate(__props.product.stock)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex-1 flex flex-col justify-between"><div><div class="inline-block bg-[#38BDF8] border-2 border-[#0F0F0F] text-[#0F0F0F] font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 mb-1.5">${ssrInterpolate(((_a = __props.product.category) == null ? void 0 : _a.name) || "MERCH")}</div><h3 class="text-sm font-bold text-[#0F0F0F] line-clamp-2 leading-snug group-hover:underline decoration-2 underline-offset-2">${ssrInterpolate(__props.product.name)}</h3></div><div class="mt-3 pt-2.5 border-t-2 border-dashed border-[#0F0F0F]/30"><div class="flex items-center justify-between mb-1.5 font-mono text-[10px] text-neutral-600 font-bold"><span>SKU: KB-${ssrInterpolate(String(__props.product.id).padStart(3, "0"))}</span><span>${ssrInterpolate(__props.product.sold_count || 0)} SOLD</span></div><div class="flex items-baseline gap-2 flex-wrap"><span class="font-mono text-base font-bold text-[#0F0F0F]">${ssrInterpolate(unref(formatRupiah)(unref(currentPrice)))}</span>`);
      if (__props.product.discount_price > 0 && __props.product.price > __props.product.discount_price) {
        _push(`<span class="font-mono text-[11px] text-neutral-500 line-through">${ssrInterpolate(unref(formatRupiah)(__props.product.price))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button type="button"${ssrIncludeBooleanAttr(unref(isOutOfStock)) ? " disabled" : ""} class="${ssrRenderClass([
        unref(isOutOfStock) ? "bg-neutral-200 text-neutral-500 border-[3px] border-[#0F0F0F] font-bold uppercase cursor-not-allowed" : "nb-btn-yellow hover:bg-[#FF5D8F]",
        "w-full mt-3 py-2 px-3 text-xs flex items-center justify-center gap-1.5"
      ])}"><span>${ssrInterpolate(unref(isOutOfStock) ? "SOLD OUT" : "+ BAG")}</span></button></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProductCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=ProductCard-D7zyHu7x.mjs.map
