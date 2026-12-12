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
  __name: "register",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    const { isDark } = useTheme();
    const name = ref("");
    const email = ref("");
    const phone = ref("");
    const address = ref("");
    const password = ref("");
    const confirmPassword = ref("");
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
        to: "/login",
        class: "nb-btn-white inline-flex items-center justify-center px-2 sm:px-4 py-1.5 text-[11px] sm:text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` SIGN IN \u2192 `);
          } else {
            return [
              createTextVNode(" SIGN IN \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></header><main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-10"><div class="nb-card w-full max-w-md overflow-hidden"><div class="bg-[#38BDF8] text-[#0D0D11] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3"><div><span class="nb-sticker bg-[#FFE600] text-[#0D0D11] mb-1">NEW FAN CLUB</span><h1 class="font-display text-2xl uppercase tracking-tight">JOIN CREW</h1></div><span class="font-mono text-xs font-bold bg-[#0D0D11] text-[#38BDF8] px-2.5 py-1"> FREE </span></div><div class="p-4 sm:p-8 space-y-4">`);
      if (unref(errorMessage)) {
        _push(`<div class="bg-[#FF4D4D] text-[#0D0D11] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="space-y-3.5 text-xs"><div><label for="reg-name" class="block font-mono font-bold uppercase mb-1"> Full Name </label><input id="reg-name"${ssrRenderAttr("value", unref(name))} type="text" required placeholder="e.g. Hitori Gotoh" class="nb-input text-sm"></div><div><label for="reg-email" class="block font-mono font-bold uppercase mb-1"> Email Address </label><input id="reg-email"${ssrRenderAttr("value", unref(email))} type="email" required placeholder="bocchi@kessokuband.jp" class="nb-input text-sm"></div><div><label for="reg-phone" class="block font-mono font-bold uppercase mb-1"> Phone Number </label><input id="reg-phone"${ssrRenderAttr("value", unref(phone))} type="text" placeholder="08xxxxxxxxxx" class="nb-input text-sm font-mono"></div><div><label for="reg-address" class="block font-mono font-bold uppercase mb-1"> Delivery Address </label><input id="reg-address"${ssrRenderAttr("value", unref(address))} type="text" placeholder="City / Delivery Address" class="nb-input text-sm"></div><div><label for="reg-password" class="block font-mono font-bold uppercase mb-1"> Password </label><input id="reg-password"${ssrRenderAttr("value", unref(password))} type="password" required placeholder="Minimum 6 characters" class="nb-input text-sm"></div><div><label for="reg-confirm" class="block font-mono font-bold uppercase mb-1"> Confirm Password </label><input id="reg-confirm"${ssrRenderAttr("value", unref(confirmPassword))} type="password" required placeholder="Re-enter password" class="nb-input text-sm"></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="nb-btn-yellow w-full py-3.5 text-xs mt-2">`);
      if (unref(loading)) {
        _push(`<span>CREATING ACCOUNT...</span>`);
      } else {
        _push(`<span>CREATE ACCOUNT \u2192</span>`);
      }
      _push(`</button></form><div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium"> Already have an account? `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "font-bold underline hover:text-[#FF5D8F] ml-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` SIGN IN \u2192 `);
          } else {
            return [
              createTextVNode(" SIGN IN \u2192 ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=register-DJ2zCh30.mjs.map
