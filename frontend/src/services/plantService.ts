import api from "@/lib/axios";
import type { Plant } from "@/types/plant";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];

const validateImage = (file: File) => {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Only JPEG, PNG, and WebP images are allowed');
  }
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Image size must be less than 5MB');
  }
};

export const plantService = {
  async getMyPlants(): Promise<Plant[]> {
    const res = await api.get("/plants");
    return res.data;
  },

  async getMyPlantById(id: string): Promise<Plant> {
    if (!id) {
      throw new Error('Plant ID is required');
    }
    const res = await api.get(`/plants/${id}`);
    return res.data
  },

  async addMyPlant(data: {
    name: string;
    description?: string;
    privatized?: boolean;
    image?: File;
  }): Promise<Plant> {
    if (!data.name || data.name.trim().length === 0) {
      throw new Error('Plant name is required');
    }
    if (data.description && data.description.length > 1000) {
      throw new Error('Description must be less than 1000 characters');
    }
    if (data.image) {
      validateImage(data.image);
    }

    const formData = new FormData();
    formData.append("name", data.name.trim());
    if (data.description) formData.append("description", data.description);
    if (data.privatized !== undefined) formData.append("privatized", data.privatized.toString());
    if (data.image) formData.append("image", data.image);

    const res = await api.post("/plants", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async updateMyPlant(
    id: string,
    data: {
      name?: string;
      description?: string;
      privatized?: boolean;
      image?: File;
    }
  ): Promise<Plant> {
    if (!id) {
      throw new Error('Plant ID is required');
    }
    if (data.name && data.name.trim().length === 0) {
      throw new Error('Plant name cannot be empty');
    }
    if (data.description && data.description.length > 1000) {
      throw new Error('Description must be less than 1000 characters');
    }
    if (data.image) {
      validateImage(data.image);
    }

    const formData = new FormData();
    if (data.name) formData.append("name", data.name.trim());
    if (data.description !== undefined) formData.append("description", data.description);
    if (data.privatized !== undefined) formData.append("privatized", data.privatized.toString());
    if (data.image) formData.append("image", data.image);

    const res = await api.put(`/plants/${id}/update`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async deleteMyPlant(id: string): Promise<void> {
    if (!id) {
      throw new Error('Plant ID is required');
    }
    await api.delete(`/plants/${id}/delete`);
  },

  async addGrowDiaryEntry(
    plantId: string,
    data: {
      date?: string;
      note?: string;
      privatized?: boolean;
      photo?: File;
    }
  ): Promise<Plant> {
    if (!plantId) {
      throw new Error('Plant ID is required');
    }
    if (data.note && data.note.length > 1000) {
      throw new Error('Note must be less than 1000 characters');
    }
    if (data.photo) {
      validateImage(data.photo);
    }

    const formData = new FormData();
    if (data.date) formData.append("date", data.date);
    if (data.note) formData.append("note", data.note);
    if (data.privatized !== undefined) formData.append("privatized", data.privatized.toString());
    if (data.photo) formData.append("photo", data.photo);

    const res = await api.post(`/plants/${plantId}/diary`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async updateGrowDiaryEntry(
    plantId: string,
    entryId: string,
    data: {
      date?: string;
      note?: string;
      privatized?: boolean;
      photo?: File;
    }
  ): Promise<Plant> {
    if (!plantId) {
      throw new Error('Plant ID is required');
    }
    if (!entryId) {
      throw new Error('Entry ID is required');
    }
    if (data.note && data.note.length > 1000) {
      throw new Error('Note must be less than 1000 characters');
    }
    if (data.photo) {
      validateImage(data.photo);
    }

    const formData = new FormData();
    if (data.date) formData.append("date", data.date);
    if (data.note !== undefined) formData.append("note", data.note);
    if (data.privatized !== undefined) formData.append("privatized", data.privatized.toString());
    if (data.photo) formData.append("photo", data.photo);

    const res = await api.put(`/plants/${plantId}/diary/${entryId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async deleteGrowDiaryEntry(plantId: string, entryId: string): Promise<void> {
    if (!plantId) {
      throw new Error('Plant ID is required');
    }
    if (!entryId) {
      throw new Error('Entry ID is required');
    }
    await api.delete(`/plants/${plantId}/diary/${entryId}`);
  },

  async getUserPlants(userId: string): Promise<Plant[]> {
    const res = await api.get(`/plants/user/${userId}`);
    return res.data;
  },

  async getPublicPlantById(id: string): Promise<Plant> {
    const res = await api.get(`/plants/public/${id}`);
    return res.data;
  }
};