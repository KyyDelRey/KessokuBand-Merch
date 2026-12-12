import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi, b as useToast } from './server.mjs';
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
    useToast();
    const slides = ref([]);
    const modalOpen = ref(false);
    const isEdit = ref(false);
    ref(null);
    const formData = ref({
      title: "",
      image_url: "",
      link_url: "/products",
      order_num: 1,
      is_active: true
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-4"><span class="font-mono text-xs font-bold text-[var(--text-muted)]"> TOTAL SLIDES: <strong class="text-[var(--text-main)]">${ssrInterpolate(unref(slides).length)}</strong></span><button type="button" class="nb-btn-yellow px-4 py-2 text-xs"> + ADD SLIDE </button></div><div class="nb-card overflow-hidden"><div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Promo slides table, scroll horizontally"><table class="w-full min-w-[720px] text-left border-collapse"><thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase"><tr><th class="p-4 w-16">Order</th><th class="p-4">Preview</th><th class="p-4">Title</th><th class="p-4">Link URL</th><th class="p-4">Status</th><th class="p-4 text-right">Actions</th></tr></thead><tbody class="divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
      ssrRenderList(unref(slides), (s) => {
        _push(`<tr class="hover:bg-[var(--bg-muted)]/50 transition-colors"><td class="p-4 font-mono font-bold text-center">${ssrInterpolate(s.order_num)}</td><td class="p-4"><img${ssrRenderAttr("src", s.image_url)}${ssrRenderAttr("alt", s.title)} class="w-36 min-w-36 h-16 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"></td><td class="p-4 font-bold">${ssrInterpolate(s.title)}</td><td class="p-4 font-mono text-[var(--text-muted)]">${ssrInterpolate(s.link_url || "/")}</td><td class="p-4 whitespace-nowrap"><span class="${ssrRenderClass([s.is_active ? "bg-[#86EFAC] text-[#0F172A]" : "bg-[var(--bg-muted)] text-[var(--text-muted)]", "nb-sticker"])}">${ssrInterpolate(s.is_active ? "ACTIVE" : "INACTIVE")}</span></td><td class="p-4 text-right whitespace-nowrap space-x-2"><button type="button" class="nb-btn-cyan px-3 py-1.5 text-[11px]"> EDIT </button><button type="button" class="nb-btn-danger px-3 py-1.5 text-[11px]"> DEL </button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(slides).length === 0) {
        _push(`<tr><td colspan="6" class="p-12 text-center font-mono text-[var(--text-muted)]"> No promo slides found. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div>`);
      if (unref(modalOpen)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(isEdit) ? "EDIT SLIDE" : "NEW SLIDE")}</h3><button type="button" class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold" aria-label="Close slide form"> \u2715 </button></div><form class="space-y-3"><div><label class="block font-mono font-bold uppercase mb-1">Slide Title</label><input${ssrRenderAttr("value", unref(formData).title)} type="text" required class="nb-input py-2 text-xs"></div><div><label class="block font-mono font-bold uppercase mb-1">Image URL</label><input${ssrRenderAttr("value", unref(formData).image_url)} type="text" placeholder="/images/merch/blackshirt-front.jpg" required class="nb-input py-2 text-xs"></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div><label class="block font-mono font-bold uppercase mb-1">Link URL</label><input${ssrRenderAttr("value", unref(formData).link_url)} type="text" class="nb-input py-2 text-xs font-mono"></div><div><label class="block font-mono font-bold uppercase mb-1">Order</label><input${ssrRenderAttr("value", unref(formData).order_num)} type="number" min="1" class="nb-input py-2 text-xs font-mono"></div></div><label class="min-h-11 md:min-h-0 flex items-center gap-2 font-mono font-bold uppercase cursor-pointer"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).is_active) ? ssrLooseContain(unref(formData).is_active, null) : unref(formData).is_active) ? " checked" : ""} class="w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#7DD3FC]"><span>Active Slide</span></label><div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2"><button type="button" class="nb-btn-white px-4 py-2 text-xs"> CANCEL </button><button type="submit" class="nb-btn-yellow px-5 py-2 text-xs">${ssrInterpolate(unref(isEdit) ? "UPDATE" : "CREATE")}</button></div></form></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/slides/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-dF0AqSBD.mjs.map
