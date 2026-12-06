import { _ as _sfc_main$1 } from './AdminSidebar-BI9338Yu.mjs';
import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi, b as useToast } from './server.mjs';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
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
    const { formatRupiah } = useFormat();
    useToast();
    const products = ref([]);
    const categories = ref([]);
    const searchQuery = ref("");
    const modalOpen = ref(false);
    const isEdit = ref(false);
    ref(null);
    const formData = ref({
      category_id: 1,
      name: "",
      price: 0,
      discount_price: 0,
      stock: 10,
      image_url: "",
      description: "",
      is_flash_sale: false
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminSidebar = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen bg-gray-100" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AdminSidebar, null, null, _parent));
      _push(`<div class="flex-1 flex flex-col min-w-0"><header class="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between"><div><h2 class="text-xl font-bold text-gray-800">Master Product (Katalog Produk)</h2><p class="text-xs text-gray-500">Kelola inventaris, harga promo, dan stok barang dagangan Shopee</p></div><button class="bg-[#233a95] hover:bg-[#1a2b6b] text-white px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Tambah Produk Baru </button></header><main class="p-8 space-y-4"><div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-wrap items-center justify-between gap-4 text-xs"><div class="flex-1 max-w-md"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Cari berdasarkan nama produk..." class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#233a95]"></div><div class="text-gray-500"> Total Produk: <strong class="text-gray-900">${ssrInterpolate(unref(products).length)} item</strong></div></div><div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"><div class="overflow-x-auto text-xs"><table class="w-full text-left"><thead class="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200"><tr><th class="p-4 w-12">ID</th><th class="p-4 w-20">Foto</th><th class="p-4">Nama Produk</th><th class="p-4">Kategori</th><th class="p-4">Harga Asli</th><th class="p-4">Harga Diskon</th><th class="p-4">Stok</th><th class="p-4">Terjual</th><th class="p-4">Flash Sale</th><th class="p-4 text-right">Aksi</th></tr></thead><tbody class="divide-y divide-gray-100 text-gray-700"><!--[-->`);
      ssrRenderList(unref(products), (p) => {
        var _a;
        _push(`<tr class="hover:bg-gray-50"><td class="p-4 font-mono font-semibold">${ssrInterpolate(p.id)}</td><td class="p-4"><img${ssrRenderAttr("src", p.image_url)}${ssrRenderAttr("alt", p.name)} class="w-12 h-12 object-cover rounded border border-gray-200"></td><td class="p-4 max-w-xs"><div class="font-bold text-gray-900 line-clamp-1">${ssrInterpolate(p.name)}</div><div class="text-[10px] text-gray-400 truncate">${ssrInterpolate(p.description)}</div></td><td class="p-4"><span class="bg-orange-50 text-[#233a95] px-2 py-0.5 rounded font-medium text-[11px]">${ssrInterpolate(((_a = p.category) == null ? void 0 : _a.name) || "-")}</span></td><td class="p-4 font-semibold text-gray-800">${ssrInterpolate(unref(formatRupiah)(p.price))}</td><td class="p-4 font-bold text-[#233a95]">${ssrInterpolate(p.discount_price > 0 ? unref(formatRupiah)(p.discount_price) : "-")}</td><td class="p-4"><span class="${ssrRenderClass(["font-bold", p.stock < 10 ? "text-red-500" : "text-gray-800"])}">${ssrInterpolate(p.stock)}</span></td><td class="p-4 text-gray-600">${ssrInterpolate(p.sold_count)}</td><td class="p-4"><span class="${ssrRenderClass([
          "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
          p.is_flash_sale ? "bg-amber-100 text-amber-800" : "bg-gray-100 text-gray-400"
        ])}">${ssrInterpolate(p.is_flash_sale ? "Ya" : "Tidak")}</span></td><td class="p-4 text-right space-x-2"><button class="px-2.5 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded font-medium transition"> Edit </button><button class="px-2.5 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded font-medium transition"> Hapus </button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(products).length === 0) {
        _push(`<tr><td colspan="10" class="p-12 text-center text-gray-400"> Tidak ada produk ditemukan. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div></main></div>`);
      if (unref(modalOpen)) {
        _push(`<div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs"><div class="bg-white rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4 text-xs"><h3 class="font-bold text-base text-gray-900 pb-2 border-b">${ssrInterpolate(unref(isEdit) ? "Edit Produk" : "Tambah Produk Baru")}</h3><form class="space-y-3"><div><label class="block font-semibold text-gray-700 mb-1">Nama Produk</label><input${ssrRenderAttr("value", unref(formData).name)} type="text" required placeholder="Contoh: TWS Wireless Earphone Stereo" class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div><div class="grid grid-cols-2 gap-3"><div><label class="block font-semibold text-gray-700 mb-1">Kategori Produk</label><select required class="w-full px-3 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:border-[#233a95]"><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(formData).category_id) ? ssrLooseContain(unref(formData).category_id, "") : ssrLooseEqual(unref(formData).category_id, "")) ? " selected" : ""}>Pilih Kategori</option><!--[-->`);
        ssrRenderList(unref(categories), (cat) => {
          _push(`<option${ssrRenderAttr("value", cat.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(formData).category_id) ? ssrLooseContain(unref(formData).category_id, cat.id) : ssrLooseEqual(unref(formData).category_id, cat.id)) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
        });
        _push(`<!--]--></select></div><div><label class="block font-semibold text-gray-700 mb-1">Stok Barang</label><input${ssrRenderAttr("value", unref(formData).stock)} type="number" min="0" required class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div></div><div class="grid grid-cols-2 gap-3"><div><label class="block font-semibold text-gray-700 mb-1">Harga Normal (Rp)</label><input${ssrRenderAttr("value", unref(formData).price)} type="number" min="0" required placeholder="100000" class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div><div><label class="block font-semibold text-gray-700 mb-1">Harga Diskon (Rp, opsional)</label><input${ssrRenderAttr("value", unref(formData).discount_price)} type="number" min="0" placeholder="75000" class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div></div><div><label class="block font-semibold text-gray-700 mb-1">URL Gambar Produk</label><input${ssrRenderAttr("value", unref(formData).image_url)} type="url" required placeholder="https://images.unsplash.com/..." class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]"></div>`);
        if (unref(formData).image_url) {
          _push(`<div class="p-2 border rounded bg-gray-50 flex items-center gap-3"><img${ssrRenderAttr("src", unref(formData).image_url)} class="w-12 h-12 object-cover rounded"><span class="text-gray-400 text-[10px]">Preview foto produk</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div><label class="block font-semibold text-gray-700 mb-1">Deskripsi Lengkap Produk</label><textarea rows="3" placeholder="Tuliskan spesifikasi, keunggulan, dan kelengkapan produk" class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#233a95]">${ssrInterpolate(unref(formData).description)}</textarea></div><div class="flex items-center gap-2 pt-2"><input id="flashSaleCheck"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).is_flash_sale) ? ssrLooseContain(unref(formData).is_flash_sale, null) : unref(formData).is_flash_sale) ? " checked" : ""} type="checkbox" class="rounded text-[#233a95] focus:ring-[#233a95]"><label for="flashSaleCheck" class="font-semibold text-gray-700 cursor-pointer"> Tampilkan di Banner Flash Sale Beranda </label></div><div class="pt-4 border-t flex justify-end gap-2"><button type="button" class="px-4 py-2 border rounded hover:bg-gray-100 transition font-medium"> Batal </button><button type="submit" class="px-5 py-2 bg-[#233a95] hover:bg-[#1a2b6b] text-white rounded font-bold transition shadow-sm">${ssrInterpolate(unref(isEdit) ? "Simpan Perubahan" : "Buat Produk")}</button></div></form></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/product/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CVXJPDj_.mjs.map
