import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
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
    const categories = ref([]);
    const modalOpen = ref(false);
    const isEdit = ref(false);
    ref(null);
    const formData = ref({
      name: "",
      slug: "",
      icon_url: "",
      description: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-4"><span class="font-mono text-xs font-bold text-[var(--text-muted)]"> TOTAL CATEGORIES: <strong class="text-[var(--text-main)]">${ssrInterpolate(unref(categories).length)}</strong></span><button type="button" class="nb-btn-yellow px-4 py-2 text-xs"> + ADD CATEGORY </button></div><div class="nb-card overflow-hidden"><div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Categories table, scroll horizontally"><table class="w-full min-w-[720px] text-left border-collapse"><thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase"><tr><th class="p-4 w-16">ID</th><th class="p-4 w-20">Icon</th><th class="p-4">Name</th><th class="p-4">Slug</th><th class="p-4">Description</th><th class="p-4 text-right">Actions</th></tr></thead><tbody class="divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<tr class="hover:bg-[var(--bg-muted)]/50 transition-colors"><td class="p-4 font-mono font-bold">${ssrInterpolate(cat.id)}</td><td class="p-4"><img${ssrRenderAttr("src", cat.icon_url || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200")}${ssrRenderAttr("alt", cat.name)} class="w-10 h-10 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"></td><td class="p-4 font-bold">${ssrInterpolate(cat.name)}</td><td class="p-4 font-mono text-[var(--text-muted)] whitespace-nowrap">${ssrInterpolate(cat.slug)}</td><td class="p-4 text-[var(--text-muted)] max-w-sm truncate"${ssrRenderAttr("title", cat.description)}>${ssrInterpolate(cat.description || "-")}</td><td class="p-4 text-right whitespace-nowrap space-x-2"><button type="button" class="nb-btn-cyan px-3 py-1.5 text-[11px]"> EDIT </button><button type="button" class="nb-btn-pink px-3 py-1.5 text-[11px]"> DEL </button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(categories).length === 0) {
        _push(`<tr><td colspan="6" class="p-12 text-center font-mono text-[var(--text-muted)]"> No categories found. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div>`);
      if (unref(modalOpen)) {
        _push(`<div class="fixed inset-0 bg-[#0D0D11]/75 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(isEdit) ? "EDIT CATEGORY" : "NEW CATEGORY")}</h3><button type="button" class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FF4D4D] hover:text-[#0D0D11] border-2 border-[var(--border-main)] font-bold" aria-label="Close category form"> \u2715 </button></div><form class="space-y-3"><div><label class="block font-mono font-bold uppercase mb-1">Category Name</label><input${ssrRenderAttr("value", unref(formData).name)} type="text" required placeholder="e.g. Apparel &amp; Tees" class="nb-input py-2 text-xs"></div><div><label class="block font-mono font-bold uppercase mb-1">Slug</label><input${ssrRenderAttr("value", unref(formData).slug)} type="text" placeholder="apparel-tees" class="nb-input py-2 text-xs font-mono"></div><div><label class="block font-mono font-bold uppercase mb-1">Icon URL</label><input${ssrRenderAttr("value", unref(formData).icon_url)} type="url" placeholder="https://images.unsplash.com/..." class="nb-input py-2 text-xs"></div><div><label class="block font-mono font-bold uppercase mb-1">Description</label><textarea rows="2" class="nb-input py-2 text-xs">${ssrInterpolate(unref(formData).description)}</textarea></div><div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2"><button type="button" class="nb-btn-white px-4 py-2 text-xs"> CANCEL </button><button type="submit" class="nb-btn-yellow px-5 py-2 text-xs">${ssrInterpolate(unref(isEdit) ? "UPDATE" : "CREATE")}</button></div></form></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/kategori/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-U2z7Pfiz.mjs.map
