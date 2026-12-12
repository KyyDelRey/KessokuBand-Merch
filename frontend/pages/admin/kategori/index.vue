<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <span class="font-mono text-xs font-bold text-[var(--text-muted)]">
        TOTAL CATEGORIES: <strong class="text-[var(--text-main)]">{{ categories.length }}</strong>
      </span>
      <button type="button" @click="openCreateModal" class="nb-btn-yellow px-4 py-2 text-xs">
        + ADD CATEGORY
      </button>
    </div>

    <div class="nb-card overflow-hidden">
      <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Categories table, scroll horizontally">
        <table class="w-full min-w-[720px] text-left border-collapse">
          <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
            <tr>
              <th class="p-4 w-16">ID</th>
              <th class="p-4 w-20">Icon</th>
              <th class="p-4">Name</th>
              <th class="p-4">Slug</th>
              <th class="p-4">Description</th>
              <th class="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y-2 divide-[var(--border-main)]/20">
            <tr
              v-for="cat in categories"
              :key="cat.id"
              class="hover:bg-[var(--bg-muted)]/50 transition-colors"
            >
              <td class="p-4 font-mono font-bold">{{ cat.id }}</td>
              <td class="p-4">
                <img
                  :src="cat.icon_url || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200'"
                  :alt="cat.name"
                  class="w-10 h-10 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"
                />
              </td>
              <td class="p-4 font-bold">{{ cat.name }}</td>
              <td class="p-4 font-mono text-[var(--text-muted)] whitespace-nowrap">{{ cat.slug }}</td>
              <td class="p-4 text-[var(--text-muted)] max-w-sm truncate" :title="cat.description">
                {{ cat.description || "-" }}
              </td>
              <td class="p-4 text-right whitespace-nowrap space-x-2">
                <button type="button" @click="openEditModal(cat)" class="nb-btn-cyan px-3 py-1.5 text-[11px]">
                  EDIT
                </button>
                <button type="button" @click="deleteCategory(cat.id)" class="nb-btn-pink px-3 py-1.5 text-[11px]">
                  DEL
                </button>
              </td>
            </tr>

            <tr v-if="categories.length === 0">
              <td colspan="6" class="p-12 text-center font-mono text-[var(--text-muted)]">
                No categories found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Create / Edit Category -->
    <div
      v-if="modalOpen"
      class="fixed inset-0 bg-[#0D0D11]/75 z-[80] flex items-center justify-center p-4"
      @click.self="modalOpen = false"
    >
      <div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs">
        <div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]">
          <h3 class="font-display text-base uppercase">
            {{ isEdit ? "EDIT CATEGORY" : "NEW CATEGORY" }}
          </h3>
          <button
            type="button"
            @click="modalOpen = false"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FF4D4D] hover:text-[#0D0D11] border-2 border-[var(--border-main)] font-bold"
            aria-label="Close category form"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveCategory" class="space-y-3">
          <div>
            <label class="block font-mono font-bold uppercase mb-1">Category Name</label>
            <input v-model="formData.name" type="text" required placeholder="e.g. Apparel & Tees" class="nb-input py-2 text-xs" />
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">Slug</label>
            <input v-model="formData.slug" type="text" placeholder="apparel-tees" class="nb-input py-2 text-xs font-mono" />
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">Icon URL</label>
            <input v-model="formData.icon_url" type="url" placeholder="https://images.unsplash.com/..." class="nb-input py-2 text-xs" />
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">Description</label>
            <textarea v-model="formData.description" rows="2" class="nb-input py-2 text-xs"></textarea>
          </div>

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

const categories = ref<any[]>([]);
const modalOpen = ref(false);
const isEdit = ref(false);
const editId = ref<number | null>(null);

const formData = ref({
  name: "",
  slug: "",
  icon_url: "",
  description: "",
});

const fetchCategories = async () => {
  try {
    const res: any = await apiFetch("/categories");
    categories.value = res.data || [];
  } catch (err) {
    console.error("Error categories:", err);
  }
};

const openCreateModal = () => {
  isEdit.value = false;
  editId.value = null;
  formData.value = { name: "", slug: "", icon_url: "", description: "" };
  modalOpen.value = true;
};

const openEditModal = (cat: any) => {
  isEdit.value = true;
  editId.value = cat.id;
  formData.value = {
    name: cat.name,
    slug: cat.slug,
    icon_url: cat.icon_url,
    description: cat.description,
  };
  modalOpen.value = true;
};

const saveCategory = async () => {
  try {
    if (isEdit.value && editId.value) {
      await apiFetch(`/admin/categories/${editId.value}`, {
        method: "PUT",
        body: formData.value,
      });
      toast.success("Kategori berhasil diperbarui!", "Kategori");
    } else {
      await apiFetch("/admin/categories", {
        method: "POST",
        body: formData.value,
      });
      toast.success("Kategori baru berhasil ditambahkan!", "Kategori");
    }
    modalOpen.value = false;
    await fetchCategories();
  } catch (err: any) {
    toast.error(err.data?.error || "Gagal menyimpan kategori", "Gagal");
  }
};

const deleteCategory = async (id: number) => {
  if (!confirm("Apakah Anda yakin ingin menghapus kategori ini?")) return;
  try {
    await apiFetch(`/admin/categories/${id}`, {
      method: "DELETE",
    });
    await fetchCategories();
    toast.success("Kategori berhasil dihapus", "Kategori");
  } catch (err: any) {
    toast.error(err.data?.error || "Gagal menghapus kategori", "Gagal");
  }
};

onMounted(() => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }
  fetchCategories();
});
</script>
