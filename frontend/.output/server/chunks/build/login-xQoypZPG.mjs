import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, ref, mergeProps, withCtx, createVNode, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useAuthStore, d as useTheme } from './server.mjs';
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
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    const { isDark } = useTheme();
    const email = ref("");
    const password = ref("");
    const loading = ref(false);
    const errorMessage = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-halftone text-[var(--text-main)] flex flex-col justify-between transition-colors duration-150" }, _attrs))}><header class="bg-[var(--bg-surface)] border-b-[3px] border-[var(--border-main)] py-3.5"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="px-2.5 py-1.5 bg-[#FF5D8F] text-[#0D0D11] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] font-display text-base sm:text-lg uppercase leading-none"${_scopeId}> KESSOKU<span class="block sm:inline"${_scopeId}>//MERCH</span></div>`);
          } else {
            return [
              createVNode("div", { class: "px-2.5 py-1.5 bg-[#FF5D8F] text-[#0D0D11] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] font-display text-base sm:text-lg uppercase leading-none" }, [
                createTextVNode(" KESSOKU"),
                createVNode("span", { class: "block sm:inline" }, "//MERCH")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex flex-wrap items-center gap-2 sm:gap-2.5"><button type="button" class="nb-btn-white inline-flex items-center justify-center px-2 sm:px-3 py-1.5 font-mono text-[11px]">${ssrInterpolate(unref(isDark) ? "\u2600 LIGHT" : "\u263E DARK")}</button>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "nb-btn-white inline-flex items-center justify-center px-2 sm:px-4 py-1.5 text-[11px] sm:text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u2190 STORE `);
          } else {
            return [
              createTextVNode(" \u2190 STORE ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></header><main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-12"><div class="nb-card w-full max-w-md overflow-hidden"><div class="bg-[#FF5D8F] text-[#0D0D11] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3"><div><span class="nb-sticker bg-[#FFE600] text-[#0D0D11] mb-1">STARRY PASS</span><h1 class="font-display text-2xl uppercase tracking-tight">SIGN IN</h1></div><span class="font-mono text-xs font-bold bg-[#0D0D11] text-[#FFE600] px-2.5 py-1"> 2026 </span></div><div class="p-4 sm:p-8 space-y-5">`);
      if (unref(errorMessage)) {
        _push(`<div class="bg-[#FF4D4D] text-[#0D0D11] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="space-y-4 text-xs"><div><label for="login-email" class="block font-mono font-bold uppercase mb-1.5"> Email Address </label><input id="login-email"${ssrRenderAttr("value", unref(email))} type="email" required placeholder="admin@kessokuband.jp or bocchi@kessokuband.jp" class="nb-input text-sm"></div><div><label for="login-password" class="block font-mono font-bold uppercase mb-1.5"> Password </label><input id="login-password"${ssrRenderAttr("value", unref(password))} type="password" required placeholder="Enter password (default: password123)" class="nb-input text-sm"></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="nb-btn-yellow w-full py-3.5 text-xs mt-2">`);
      if (unref(loading)) {
        _push(`<span>SIGNING IN...</span>`);
      } else {
        _push(`<span>SIGN IN TO KESSOKU//MERCH \u2192</span>`);
      }
      _push(`</button></form><div class="bg-[var(--bg-muted)] border-[3px] border-[var(--border-main)] p-4 space-y-2.5 text-xs"><p class="font-mono font-bold uppercase text-[11px]"> \u26A1 Quick Test Accounts: </p><div class="flex flex-col min-[360px]:flex-row gap-2"><button type="button" class="nb-btn-cyan flex-1 py-2 text-[11px]"> DEMO ADMIN </button><button type="button" class="nb-btn-white flex-1 py-2 text-[11px]"> DEMO BOCCHI </button></div></div><div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium"> New to Kessoku Band Merch? `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/register",
        class: "font-bold underline hover:text-[#FF5D8F] ml-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` CREATE AN ACCOUNT \u2192 `);
          } else {
            return [
              createTextVNode(" CREATE AN ACCOUNT \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></main><footer class="bg-[var(--bg-surface)] text-[var(--text-muted)] border-t-[3px] border-[var(--border-main)] px-4 py-4 text-center font-mono text-[11px]"> \xA9 2026 <span class="text-[#FF5D8F] font-bold">KESSOKU BAND</span> / STARRY RECORDS. ALL RIGHTS RESERVED. </footer></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=login-xQoypZPG.mjs.map
