<template>
  <div class="space-y-5">
    <!-- Toolbar -->
    <div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
      <div class="w-full sm:flex-1 min-w-0 sm:min-w-[220px] max-w-md">
        <input
          v-model="searchQuery"
          @input="fetchProducts"
          type="text"
          placeholder="Search merch by name..."
          class="nb-input py-2 text-xs"
        />
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <span class="font-mono font-bold text-[var(--text-muted)]">
          TOTAL: <strong class="text-[var(--text-main)]">{{ products.length }} ITEMS</strong>
        </span>
        <button
          type="button"
          @click="openCreateModal"
          class="nb-btn-yellow px-4 py-2 text-xs"
        >
          + ADD MERCH
        </button>
      </div>
    </div>

    <!-- Products Table -->
    <div class="nb-card overflow-hidden">
      <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Merch catalog table, scroll horizontally">
        <table class="w-full min-w-[960px] text-left border-collapse">
          <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
            <tr>
              <th class="p-4 whitespace-nowrap">SKU</th>
              <th class="p-4">Photo</th>
              <th class="p-4">Merch Name</th>
              <th class="p-4">Category</th>
              <th class="p-4 whitespace-nowrap">Price</th>
              <th class="p-4 whitespace-nowrap">Promo</th>
              <th class="p-4">Stock</th>
              <th class="p-4">Sold</th>
              <th class="p-4">Featured</th>
              <th class="p-4 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y-2 divide-[var(--border-main)]/20">
            <tr
              v-for="p in products"
              :key="p.id"
              class="hover:bg-[var(--bg-muted)]/50 transition-colors"
            >
              <td class="p-4 font-mono font-bold whitespace-nowrap">
                CC-{{ String(p.id).padStart(3, "0") }}
              </td>
              <td class="p-4">
                <img
                  :src="p.image_url"
                  :alt="p.name"
                  class="w-12 min-w-12 h-12 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"
                />
              </td>
              <td class="p-4 min-w-[180px] max-w-xs">
                <div class="font-bold line-clamp-1">{{ p.name }}</div>
                <div class="text-[10px] text-[var(--text-muted)] truncate">{{ p.description }}</div>
              </td>
              <td class="p-4">
                <span class="nb-sticker bg-[#7DD3FC] text-[#0F172A]">
                  {{ p.category?.name || "-" }}
                </span>
              </td>
              <td class="p-4 font-mono font-bold whitespace-nowrap">{{ formatRupiah(p.price) }}</td>
              <td class="p-4 font-mono font-bold text-[#6C9CE6] whitespace-nowrap">
                {{ p.discount_price > 0 ? formatRupiah(p.discount_price) : "-" }}
              </td>
              <td class="p-4">
                <span
                  class="nb-sticker"
                  :class="p.stock <= 10 ? 'bg-[#FDA4AF] text-[#0F172A]' : 'bg-[#86EFAC] text-[#0F172A]'"
                >
                  {{ p.stock }}
                </span>
              </td>
              <td class="p-4 font-mono font-bold">{{ p.sold_count }}</td>
              <td class="p-4">
                <span
                  class="nb-sticker"
                  :class="p.is_flash_sale ? 'bg-[#6C9CE6] text-[#0F172A]' : 'bg-[var(--bg-muted)] text-[var(--text-muted)]'"
                >
                  {{ p.is_flash_sale ? "DROP" : "STD" }}
                </span>
              </td>
              <td class="p-4 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  @click="openEditModal(p)"
                  class="nb-btn-cyan px-3 py-1.5 text-[11px]"
                >
                  EDIT
                </button>
                <button
                  type="button"
                  @click="deleteProduct(p.id)"
                  class="nb-btn-danger px-3 py-1.5 text-[11px]"
                >
                  DEL
                </button>
              </td>
            </tr>

            <tr v-if="products.length === 0">
              <td colspan="10" class="p-12 text-center font-mono text-[var(--text-muted)]">
                No merch products found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Create / Edit Product -->
    <div
      v-if="modalOpen"
      class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"
      @click.self="modalOpen = false"
    >
      <div class="nb-card nb-modal-panel max-w-lg w-full p-4 sm:p-6 space-y-4 text-xs">
        <div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]">
          <h3 class="font-display text-base uppercase">
            {{ isEdit ? "EDIT MERCH ITEM" : "ADD NEW MERCH" }}
          </h3>
          <button
            type="button"
            @click="modalOpen = false"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"
            aria-label="Close merch form"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveProduct" class="space-y-3.5">
          <div>
            <label class="block font-mono font-bold uppercase mb-1">Category</label>
            <select v-model.number="formData.category_id" required class="nb-input py-2 text-xs">
              <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">Merch Name</label>
            <input v-model="formData.name" type="text" required class="nb-input py-2 text-xs" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-mono font-bold uppercase mb-1">Price (Rp)</label>
              <input v-model.number="formData.price" type="number" required min="0" class="nb-input py-2 text-xs font-mono" />
            </div>
            <div>
              <label class="block font-mono font-bold uppercase mb-1">Promo (Rp)</label>
              <input v-model.number="formData.discount_price" type="number" min="0" class="nb-input py-2 text-xs font-mono" />
            </div>
            <div>
              <label class="block font-mono font-bold uppercase mb-1">Stock</label>
              <input v-model.number="formData.stock" type="number" required min="0" class="nb-input py-2 text-xs font-mono" />
            </div>
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">Image URL</label>
            <input v-model="formData.image_url" type="text" placeholder="/images/merch/blackshirt-front.jpg" required class="nb-input py-2 text-xs" />
          </div>
          <div>
            <label class="block font-mono font-bold uppercase mb-1">Gallery images (one path per line)</label>
            <textarea v-model="galleryPaths" rows="3" class="nb-input py-2 text-xs" placeholder="/images/merch/blackshirt-back.jpg"></textarea>
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">Description</label>
            <textarea v-model="formData.description" rows="3" class="nb-input py-2 text-xs"></textarea>
          </div>

          <label class="min-h-11 md:min-h-0 flex items-center gap-2 font-mono font-bold uppercase cursor-pointer">
            <input type="checkbox" v-model="formData.is_flash_sale" class="w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#6C9CE6]" />
            <span>Highlight as Featured / Headliner Drop</span>
          </label>

          <div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
            <button type="button" @click="modalOpen = false" class="nb-btn-white px-4 py-2 text-xs">
              CANCEL
            </button>
            <button type="submit" class="nb-btn-yellow px-6 py-2 text-xs">
              {{ isEdit ? "UPDATE MERCH" : "CREATE MERCH" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useFormat } from "~/composables/useFormat";

definePageMeta({ layout: "admin" });

const authStore = useAuthStore();
const { apiFetch } = useApi();
const { formatRupiah } = useFormat();
const toast = useToast();

const products = ref<any[]>([]);
const categories = ref<any[]>([]);
const searchQuery = ref("");

const modalOpen = ref(false);
const isEdit = ref(false);
const editId = ref<number | null>(null);
const galleryPaths = ref("");

const formData = ref({
  category_id: 1,
  name: "",
  price: 0,
  discount_price: 0,
  stock: 10,
  image_url: "",
  description: "",
  is_flash_sale: false,
});

const fetchProducts = async () => {
  try {
    const params = new URLSearchParams();
    if (searchQuery.value) params.append("q", searchQuery.value);
    const res: any = await apiFetch(`/products?${params.toString()}`);
    products.value = res.data || [];
  } catch (err) {
    console.error("Error products:", err);
  }
};

const fetchCategories = async () => {
  try {
    const res: any = await apiFetch("/categories");
    categories.value = res.data || [];
  } catch (err) {
    console.error("Error categories:", err);
  }
};

const openCreateModal = () => {
  galleryPaths.value = "";
  isEdit.value = false;
  editId.value = null;
  formData.value = {
    category_id: categories.value[0]?.id || 1,
    name: "",
    price: 250000,
    discount_price: 0,
    stock: 25,
    image_url: "/images/merch/blackshirt-front.jpg",
    description: "",
    is_flash_sale: false,
  };
  modalOpen.value = true;
};

const openEditModal = (p: any) => {
  galleryPaths.value = (p.images || []).join("\n");
  isEdit.value = true;
  editId.value = p.id;
  formData.value = {
    category_id: p.category_id,
    name: p.name,
    price: p.price,
    discount_price: p.discount_price,
    stock: p.stock,
    image_url: p.image_url,
    description: p.description,
    is_flash_sale: p.is_flash_sale,
  };
  modalOpen.value = true;
};

const saveProduct = async () => {
  try {
    if (isEdit.value && editId.value) {
      await apiFetch(`/admin/products/${editId.value}`, {
        method: "PUT",
        body: { ...formData.value, images: galleryPaths.value.split(/\r?\n/).map(path => path.trim()).filter(Boolean) },
      });
      toast.success("Merch berhasil diperbarui!", "Merch Catalog");
    } else {
      await apiFetch("/admin/products", {
        method: "POST",
        body: { ...formData.value, images: galleryPaths.value.split(/\r?\n/).map(path => path.trim()).filter(Boolean) },
      });
      toast.success("Merch baru berhasil ditambahkan!", "Merch Catalog");
    }
    modalOpen.value = false;
    await fetchProducts();
  } catch (err: any) {
    toast.error(err.data?.error || "Gagal menyimpan merch", "Gagal");
  }
};

const deleteProduct = async (id: number) => {
  if (!confirm("Apakah Anda yakin ingin menghapus merch ini?")) return;
  try {
    await apiFetch(`/admin/products/${id}`, {
      method: "DELETE",
    });
    await fetchProducts();
    toast.success("Merch berhasil dihapus", "Merch Catalog");
  } catch (err: any) {
    toast.error(err.data?.error || "Gagal menghapus merch", "Gagal");
  }
};

onMounted(() => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }
  fetchProducts();
  fetchCategories();
});
</script>
