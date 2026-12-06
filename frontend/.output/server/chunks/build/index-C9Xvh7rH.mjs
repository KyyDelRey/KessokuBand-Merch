import { _ as _sfc_main$1 } from './AdminSidebar-BI9338Yu.mjs';
import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi, b as useToast } from './server.mjs';
import './nuxt-link-BP3Ohwlv.mjs';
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
      const _component_AdminSidebar = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen bg-gray-100" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AdminSidebar, null, null, _parent));
      _push(`<div class="flex-1 flex flex-col min-w-0"><header class="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between"><div><h2 class="text-xl font-bold text-gray-800">Master Slide (Banner Promo)</h2><p class="text-xs text-gray-500">Kelola gambar slide carousel di halaman utama Shopee</p></div><button class="bg-[#233a95] hover:bg-[#1a2b6b] text-white px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Tambah Slide Baru </button></header><main class="p-8"><div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"><div class="overflow-x-auto text-xs"><table class="w-full text-left"><thead class="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200"><tr><th class="p-4 w-16">Urutan</th><th class="p-4">Preview Gambar</th><th class="p-4">Judul Banner Promo</th><th class="p-4">Tautan Link</th><th class="p-4">Status</th><th class="p-4 text-right">Aksi</th></tr></thead><tbody class="divide-y divide-gray-100 text-gray-700"><!--[-->`);
      ssrRenderList(unref(slides), (s) => {
        _push(`<tr class="hover:bg-gray-50"><td class="p-4 font-bold text-center bg-gray-50/50">${ssrInterpolate(s.order_num)}</td><td class="p-4"><img${ssrRenderAttr("src", s.image_url)}${ssrRenderAttr("alt", s.title)} class="w-36 h-16 object-cover rounded border border-gray-200 shadow-2xs"></td><td class="p-4 font-semibold text-gray-900">${ssrInterpolate(s.title)}</td><td class="p-4 font-mono text-gray-500">${ssrInterpolate(s.link_url || "/")}</td><td class="p-4"><span class="${ssrRenderClass([
          "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
          s.is_active ? "bg-emerald-100 text-emerald-800" : "bg-gray-200 text-gray-600"
        ])}">${ssrInterpolate(s.is_active ? "Aktif" : "Non-Aktif")}</span></td><td class="p-4 text-right space-x-2"><button class="px-2.5 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded font-medium transition"> Edit </button><button class="px-2.5 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded font-medium transition"> Hapus </button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(slides).length === 0) {
        _push(`<tr><td colspan="6" class="p-12 text-center text-gray-400"> Belum ada slide banner. Klik tombol di kanan atas untuk menambah. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div></main></div>`);
      if (unref(modalOpen)) {
        _push(`<div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs"><div class="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs"><h3 class="font-bold text-base text-gray-900 pb-2 border-b">${ssrInterpolate(unref(isEdit) ? "Edit Slide Banner" : "Tambah Slide Banner Baru")}</h3><form class="space-y-3"><div><label class="block font-semibold text-gray-700 mb-1">Judul Banner Promo</label><input${ssrRenderAttr("value", unref(formData).title)} type="text" required placeholder="Contoh: Shopee Mantul Sale 90%" class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div><div><label class="block font-semibold text-gray-700 mb-1">URL Gambar (Image URL)</label><input${ssrRenderAttr("value", unref(formData).image_url)} type="url" required placeholder="https://images.unsplash.com/..." class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div>`);
        if (unref(formData).image_url) {
          _push(`<div class="rounded overflow-hidden border border-gray-200"><img${ssrRenderAttr("src", unref(formData).image_url)} class="w-full h-24 object-cover"></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div><label class="block font-semibold text-gray-700 mb-1">Tautan Link</label><input${ssrRenderAttr("value", unref(formData).link_url)} type="text" placeholder="/products" class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div><div class="grid grid-cols-2 gap-3"><div><label class="block font-semibold text-gray-700 mb-1">Nomor Urutan</label><input${ssrRenderAttr("value", unref(formData).order_num)} type="number" class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div><div><label class="block font-semibold text-gray-700 mb-1">Status Tampil</label><select class="w-full px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#233a95]"><option${ssrRenderAttr("value", true)}${ssrIncludeBooleanAttr(Array.isArray(unref(formData).is_active) ? ssrLooseContain(unref(formData).is_active, true) : ssrLooseEqual(unref(formData).is_active, true)) ? " selected" : ""}>Aktif (Tampilkan)</option><option${ssrRenderAttr("value", false)}${ssrIncludeBooleanAttr(Array.isArray(unref(formData).is_active) ? ssrLooseContain(unref(formData).is_active, false) : ssrLooseEqual(unref(formData).is_active, false)) ? " selected" : ""}>Non-Aktif (Sembunyikan)</option></select></div></div><div class="pt-4 border-t flex justify-end gap-2"><button type="button" class="px-4 py-2 border rounded hover:bg-gray-100 transition font-medium"> Batal </button><button type="submit" class="px-5 py-2 bg-[#233a95] hover:bg-[#1a2b6b] text-white rounded font-bold transition shadow-sm">${ssrInterpolate(unref(isEdit) ? "Simpan Perubahan" : "Buat Slide")}</button></div></form></div></div>`);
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
//# sourceMappingURL=index-C9Xvh7rH.mjs.map
