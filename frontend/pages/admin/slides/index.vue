<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <span class="font-mono text-xs font-bold text-[var(--text-muted)]">
        TOTAL SLIDES: <strong class="text-[var(--text-main)]">{{ slides.length }}</strong>
      </span>
      <button type="button" @click="openCreateModal" class="nb-btn-yellow px-4 py-2 text-xs">
        + ADD SLIDE
      </button>
    </div>

    <div class="nb-card overflow-hidden">
      <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Promo slides table, scroll horizontally">
        <table class="w-full min-w-[720px] text-left border-collapse">
          <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
            <tr>
              <th class="p-4 w-16">Order</th>
              <th class="p-4">Preview</th>
              <th class="p-4">Title</th>
              <th class="p-4">Link URL</th>
              <th class="p-4">Status</th>
              <th class="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y-2 divide-[var(--border-main)]/20">
            <tr
              v-for="s in slides"
              :key="s.id"
              class="hover:bg-[var(--bg-muted)]/50 transition-colors"
            >
              <td class="p-4 font-mono font-bold text-center">{{ s.order_num }}</td>
              <td class="p-4">
                <img
                  :src="s.image_url"
                  :alt="s.title"
                  class="w-36 min-w-36 h-16 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"
                />
              </td>
              <td class="p-4 font-bold">{{ s.title }}</td>
              <td class="p-4 font-mono text-[var(--text-muted)]">{{ s.link_url || "/" }}</td>
              <td class="p-4 whitespace-nowrap">
                <span
                  class="nb-sticker"
                  :class="s.is_active ? 'bg-[#86EFAC] text-[#0F172A]' : 'bg-[var(--bg-muted)] text-[var(--text-muted)]'"
                >
                  {{ s.is_active ? "ACTIVE" : "INACTIVE" }}
                </span>
              </td>
              <td class="p-4 text-right whitespace-nowrap space-x-2">
                <button type="button" @click="openEditModal(s)" class="nb-btn-cyan px-3 py-1.5 text-[11px]">
                  EDIT
                </button>
                <button type="button" @click="deleteSlide(s.id)" class="nb-btn-danger px-3 py-1.5 text-[11px]">
                  DEL
                </button>
              </td>
            </tr>

            <tr v-if="slides.length === 0">
              <td colspan="6" class="p-12 text-center font-mono text-[var(--text-muted)]">
                No promo slides found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Create / Edit Slide -->
    <div
      v-if="modalOpen"
      class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"
      @click.self="modalOpen = false"
    >
      <div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs">
        <div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]">
          <h3 class="font-display text-base uppercase">
            {{ isEdit ? "EDIT SLIDE" : "NEW SLIDE" }}
          </h3>
          <button
            type="button"
            @click="modalOpen = false"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"
            aria-label="Close slide form"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveSlide" class="space-y-3">
          <div>
            <label class="block font-mono font-bold uppercase mb-1">Slide Title</label>
            <input v-model="formData.title" type="text" required class="nb-input py-2 text-xs" />
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">Image URL</label>
            <input v-model="formData.image_url" type="text" placeholder="/images/merch/blackshirt-front.jpg" required class="nb-input py-2 text-xs" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-mono font-bold uppercase mb-1">Link URL</label>
              <input v-model="formData.link_url" type="text" class="nb-input py-2 text-xs font-mono" />
            </div>
            <div>
              <label class="block font-mono font-bold uppercase mb-1">Order</label>
              <input v-model.number="formData.order_num" type="number" min="1" class="nb-input py-2 text-xs font-mono" />
            </div>
          </div>

          <label class="min-h-11 md:min-h-0 flex items-center gap-2 font-mono font-bold uppercase cursor-pointer">
            <input type="checkbox" v-model="formData.is_active" class="w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#7DD3FC]" />
            <span>Active Slide</span>
          </label>

          <div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
            <button type="button" @click="modalOpen = false" class="nb-btn-white px-4 py-2 text-xs">
              CANCEL
            </button>
            <button type="submit" class="nb-btn-yellow px-5 py-2 text-xs">
              {{ isEdit ? "UPDATE" : "CREATE" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";

definePageMeta({ layout: "admin" });

const authStore = useAuthStore();
const { apiFetch } = useApi();
const toast = useToast();

const slides = ref<any[]>([]);
const modalOpen = ref(false);
const isEdit = ref(false);
const editId = ref<number | null>(null);

const formData = ref({
  title: "",
  image_url: "",
  link_url: "/products",
  order_num: 1,
  is_active: true,
});

const fetchSlides = async () => {
  try {
    const res: any = await apiFetch("/admin/slides");
    slides.value = res.data || [];
  } catch (err) {
    console.error("Error slides:", err);
  }
};

const openCreateModal = () => {
  isEdit.value = false;
  editId.value = null;
  formData.value = {
    title: "",
    image_url: "",
    link_url: "/products",
    order_num: (slides.value.length || 0) + 1,
    is_active: true,
  };
  modalOpen.value = true;
};

const openEditModal = (slide: any) => {
  isEdit.value = true;
  editId.value = slide.id;
  formData.value = {
    title: slide.title,
    image_url: slide.image_url,
    link_url: slide.link_url,
    order_num: slide.order_num,
    is_active: slide.is_active,
  };
  modalOpen.value = true;
};

const saveSlide = async () => {
  try {
    if (isEdit.value && editId.value) {
      await apiFetch(`/admin/slides/${editId.value}`, {
        method: "PUT",
        body: formData.value,
      });
      toast.success("Slide berhasil diperbarui!", "Slide Banner");
    } else {
      await apiFetch("/admin/slides", {
        method: "POST",
        body: formData.value,
      });
      toast.success("Slide baru berhasil ditambahkan!", "Slide Banner");
    }
    modalOpen.value = false;
    await fetchSlides();
  } catch (err: any) {
    toast.error(err.data?.error || "Gagal menyimpan slide", "Gagal");
  }
};

const deleteSlide = async (id: number) => {
  if (!confirm("Apakah Anda yakin ingin menghapus slide ini?")) return;
  try {
    await apiFetch(`/admin/slides/${id}`, {
      method: "DELETE",
    });
    await fetchSlides();
    toast.success("Slide berhasil dihapus", "Slide Banner");
  } catch (err: any) {
    toast.error(err.data?.error || "Gagal menghapus slide", "Gagal");
  }
};

onMounted(() => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }
  fetchSlides();
});
</script>
