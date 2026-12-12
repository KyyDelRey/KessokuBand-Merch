import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

// Keep drawers usable with touch, keyboard, route changes, and screen rotation.
export const useMobileDrawer = (desktopBreakpoint = 768) => {
  const isOpen = ref(false);
  const isDesktop = ref(false);
  const triggerRef = ref<HTMLElement | null>(null);
  const panelRef = ref<HTMLElement | null>(null);
  const route = useRoute();
  let media: MediaQueryList | undefined;
  let previousOverflow: string | undefined;

  const close = () => {
    isOpen.value = false;
  };

  const unlockScroll = () => {
    if (previousOverflow !== undefined) {
      document.body.style.overflow = previousOverflow;
      previousOverflow = undefined;
    }
  };

  const syncScreen = () => {
    isDesktop.value = media?.matches ?? false;
    if (isDesktop.value) close();
  };

  const onKeydown = (event: KeyboardEvent) => {
    if (!isOpen.value) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab") return;

    const items = Array.from(
      panelRef.value?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]',
      ) ?? [],
    ).filter((element) => element.getClientRects().length > 0);
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) {
      event.preventDefault();
      panelRef.value?.focus();
    } else if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.value)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  watch(isOpen, async (open) => {
    if (!import.meta.client) return;
    if (open) {
      previousOverflow ??= document.body.style.overflow;
      document.body.style.overflow = "hidden";
      await nextTick();
      if (isOpen.value) panelRef.value?.focus();
    } else {
      unlockScroll();
      await nextTick();
      if (triggerRef.value?.getClientRects().length) triggerRef.value.focus();
    }
  });

  watch(() => route.fullPath, close);

  onMounted(() => {
    media = window.matchMedia(`(min-width: ${desktopBreakpoint}px)`);
    syncScreen();
    media.addEventListener("change", syncScreen);
    document.addEventListener("keydown", onKeydown);
  });

  onBeforeUnmount(() => {
    media?.removeEventListener("change", syncScreen);
    document.removeEventListener("keydown", onKeydown);
    unlockScroll();
  });

  return { isOpen, isDesktop, triggerRef, panelRef, close };
};
