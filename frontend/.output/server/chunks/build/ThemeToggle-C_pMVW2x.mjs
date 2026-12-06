import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { Sun, Moon } from 'lucide-vue-next';
import { d as useTheme } from './server.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ThemeToggle",
  __ssrInlineRender: true,
  setup(__props) {
    const { isDark } = useTheme();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        "aria-label": unref(isDark) ? "Switch to Light Mode" : "Switch to Dark Mode",
        title: unref(isDark) ? "Switch to Light Mode" : "Switch to Dark Mode",
        class: "nb-btn-white h-10 px-2.5 sm:px-3 flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold whitespace-nowrap"
      }, _attrs))}>`);
      if (unref(isDark)) {
        _push(ssrRenderComponent(unref(Sun), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Moon), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      }
      _push(`<span class="hidden sm:inline">${ssrInterpolate(unref(isDark) ? "LIGHT" : "DARK")}</span></button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ThemeToggle.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=ThemeToggle-C_pMVW2x.mjs.map
