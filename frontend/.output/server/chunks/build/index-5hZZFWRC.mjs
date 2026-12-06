import { _ as _sfc_main$1 } from './AdminSidebar-BI9338Yu.mjs';
import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi } from './server.mjs';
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
    const { formatDate } = useFormat();
    const users = ref([]);
    const searchQuery = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AdminSidebar = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen bg-gray-100" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AdminSidebar, null, null, _parent));
      _push(`<div class="flex-1 flex flex-col min-w-0"><header class="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between"><div><h2 class="text-xl font-bold text-gray-800">Manajemen Pengguna (User)</h2><p class="text-xs text-gray-500">Daftar seluruh akun pengguna yang terdaftar di sistem</p></div></header><main class="p-8 space-y-4"><div class="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between gap-4 text-xs"><div class="flex-1 max-w-md"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Cari berdasarkan nama atau email pengguna..." class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#233a95]"></div><div class="text-gray-500"> Total Pengguna: <strong class="text-gray-900">${ssrInterpolate(unref(users).length)}</strong></div></div><div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"><div class="overflow-x-auto text-xs"><table class="w-full text-left"><thead class="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200"><tr><th class="p-4">ID</th><th class="p-4">Nama Lengkap</th><th class="p-4">Email</th><th class="p-4">No. HP / WA</th><th class="p-4">Alamat</th><th class="p-4">Role</th><th class="p-4">Terdaftar</th></tr></thead><tbody class="divide-y divide-gray-100 text-gray-700"><!--[-->`);
      ssrRenderList(unref(users), (u) => {
        _push(`<tr class="hover:bg-gray-50"><td class="p-4 font-mono font-semibold">${ssrInterpolate(u.id)}</td><td class="p-4 font-bold text-gray-900 flex items-center gap-2"><div class="w-7 h-7 rounded-full bg-orange-100 text-[#233a95] flex items-center justify-center font-bold text-xs">${ssrInterpolate(u.name.charAt(0))}</div><span>${ssrInterpolate(u.name)}</span></td><td class="p-4 font-mono text-gray-600">${ssrInterpolate(u.email)}</td><td class="p-4">${ssrInterpolate(u.phone || "-")}</td><td class="p-4 max-w-xs truncate"${ssrRenderAttr("title", u.address)}>${ssrInterpolate(u.address || "-")}</td><td class="p-4"><span class="${ssrRenderClass([
          "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
          u.role === "admin" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
        ])}">${ssrInterpolate(u.role)}</span></td><td class="p-4 text-gray-400">${ssrInterpolate(unref(formatDate)(u.created_at))}</td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(users).length === 0) {
        _push(`<tr><td colspan="7" class="p-12 text-center text-gray-400"> Tidak ada pengguna ditemukan. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div></main></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/user/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-5hZZFWRC.mjs.map
