<template>
  <div
    class="fixed top-5 right-5 z-[99999] flex flex-col gap-3 max-w-sm w-full px-4 sm:px-0 pointer-events-none"
  >
    <TransitionGroup
      enter-active-class="transform ease-out duration-200 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-4"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="pointer-events-auto bg-white border-[3px] border-[#0F0F0F] shadow-[4px_4px_0px_#0F0F0F] flex items-stretch overflow-hidden"
      >
        <!-- Left Accent Strip -->
        <div
          class="w-3 flex-shrink-0 border-r-[3px] border-[#0F0F0F]"
          :class="getAccentBg(toast.type)"
        ></div>

        <!-- Content -->
        <div class="flex-1 p-3.5 flex items-start justify-between gap-3">
          <div>
            <h4
              v-if="toast.title"
              class="font-display text-xs uppercase tracking-wider text-[#0F0F0F] mb-0.5"
            >
              {{ toast.title }}
            </h4>
            <p
              class="text-xs font-medium text-[#0F0F0F] whitespace-pre-line leading-snug"
            >
              {{ toast.message }}
            </p>
          </div>

          <button
            type="button"
            @click="remove(toast.id)"
            class="flex-shrink-0 w-6 h-6 border-2 border-[#0F0F0F] bg-[#F4F3EE] hover:bg-[#FF5D8F] flex items-center justify-center font-bold text-xs transition-colors"
            title="Tutup"
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useToast } from "~/composables/useToast";

const { toasts, remove } = useToast();

const getAccentBg = (type: string) => {
  switch (type) {
    case "success":
      return "bg-[#FFE600]";
    case "error":
      return "bg-[#FF5D8F]";
    case "warning":
      return "bg-[#FFE600]";
    default:
      return "bg-[#38BDF8]";
  }
};
</script>
