import { create } from "zustand";
import { plantService } from "@/services/plantService";
import { toast } from "sonner";
import type { PlantState } from "@/types/store";
import { persist } from "zustand/middleware";

export const usePlantStore = create<PlantState>()(
  persist(
    (set) => ({
      plants: [],
      currentPlant: null,
      loading: false,
      error: null,

      fetchMyPlants: async () => {
        set({ loading: true, error: null });
        try {
          const plants = await plantService.getMyPlants();
          set({ plants, loading: false });
        } catch (error) {
          console.error("Get plants error:", error);
          toast.error("Failed to get plants. Try again later!");
          set({ loading: false });
        }
      },

      fetchPlantById: async (id) => {
        set({ loading: true, error: null });
        try {
          const plant = await plantService.getMyPlantById(id);

          set((state) => ({
            currentPlant: plant,
            plants: state.plants.length
              ? state.plants.map((p) => (p._id === id ? plant : p))
              : state.plants,
            loading: false,
          }));
        } catch (error) {
          console.error("Get plant by ID error:", error);
          toast.error("Failed to get plant. Try again later!");
          set({ loading: false });
        }
      },

      addPlant: async (data) => {
        set({ loading: true, error: null });
        try {
          const newPlant = await plantService.addMyPlant(data);

          set((state) => ({
            plants: [...state.plants, newPlant],
            loading: false,
          }));

          toast.success("Plant added successfully!");
        } catch (error) {
          console.error("Add plant error:", error);
          toast.error("Failed to add plant. Try again later!");
          set({ loading: false });
        }
      },

      updatePlant: async (id, data) => {
        set({ loading: true, error: null });
        try {
          const updatedPlant = await plantService.updateMyPlant(id, data);

          set((state) => ({
            plants: state.plants.map((plant) =>
              plant._id === id ? updatedPlant : plant
            ),
            currentPlant:
              state.currentPlant?._id === id
                ? updatedPlant
                : state.currentPlant,
            loading: false,
          }));

          toast.success("Plant updated successfully!");
        } catch (error) {
          console.error("Update plant error:", error);
          toast.error("Failed to update plant. Try again later!");
          set({ loading: false });
        }
      },

      deletePlant: async (id) => {
        set({ loading: true, error: null });
        try {
          await plantService.deleteMyPlant(id);

          set((state) => ({
            plants: state.plants.filter((plant) => plant._id !== id),
            currentPlant:
              state.currentPlant?._id === id ? null : state.currentPlant,
            loading: false,
          }));

          toast.success("Plant deleted successfully!");
        } catch (error) {
          console.error("Delete plant error:", error);
          toast.error("Failed to delete plant. Try again later!");
          set({ loading: false });
        }
      },

      addGrowDiaryEntry: async (plantId, data) => {
        set({ loading: true, error: null });
        try {
          const updatedPlant = await plantService.addGrowDiaryEntry(
            plantId,
            data
          );

          set((state) => ({
            plants: state.plants.map((plant) =>
              plant._id === plantId ? updatedPlant : plant
            ),
            currentPlant:
              state.currentPlant?._id === plantId
                ? updatedPlant
                : state.currentPlant,
            loading: false,
          }));

          toast.success("Diary entry added successfully!");
        } catch (error) {
          console.error("Add diary error:", error);
          toast.error("Failed to add diary. Try again later!");
          set({ loading: false });
        }
      },

      updateGrowDiaryEntry: async (plantId, entryId, data) => {
        set({ loading: true, error: null });
        try {
          const updatedPlant = await plantService.updateGrowDiaryEntry(
            plantId,
            entryId,
            data
          );

          set((state) => ({
            plants: state.plants.map((plant) =>
              plant._id === plantId ? updatedPlant : plant
            ),
            currentPlant:
              state.currentPlant?._id === plantId
                ? updatedPlant
                : state.currentPlant,
            loading: false,
          }));

          toast.success("Diary entry updated successfully!");
        } catch (error) {
          console.error("Update diary error:", error);
          toast.error("Failed to update diary. Try again later!");
          set({ loading: false });
        }
      },

      deleteGrowDiaryEntry: async (plantId, entryId) => {
        set({ loading: true, error: null });
        try {
          await plantService.deleteGrowDiaryEntry(plantId, entryId);

          set((state) => ({
            plants: state.plants.map((plant) =>
              plant._id === plantId
                ? {
                    ...plant,
                    growDiary: plant.growDiary?.filter(
                      (entry) => entry._id !== entryId
                    ),
                  }
                : plant
            ),
            currentPlant:
              state.currentPlant?._id === plantId
                ? {
                    ...state.currentPlant,
                    growDiary: state.currentPlant.growDiary?.filter(
                      (entry) => entry._id !== entryId
                    ),
                  }
                : state.currentPlant,
            loading: false,
          }));

          toast.success("Diary entry deleted successfully!");
        } catch (error) {
          console.error("Delete diary error:", error);
          toast.error("Failed to delete diary. Try again later!");
          set({ loading: false });
        }
      },

      fetchUserPlants: async (userId) => {
        set({ loading: true, error: null });
        try {
          const plants = await plantService.getUserPlants(userId);
          set({ plants, loading: false });
        } catch (error) {
          console.error("Get plants error:", error);
          toast.error("Failed to get plants. Try again later!");
          set({ loading: false });
        }
      },

      fetchPublicPlantById: async (id) => {
        set({ loading: true, error: null });
        try {
          const plant = await plantService.getPublicPlantById(id);

          set((state) => ({
            currentPlant: plant,
            plants: state.plants.length
              ? state.plants.map((p) => (p._id === id ? plant : p))
              : state.plants,
            loading: false,
          }));
        } catch (error) {
          console.error("Get plant by ID error:", error);
          toast.error("Failed to get plant. Try again later!");
          set({ loading: false });
        }
      },
 
      clearError: () => set({ error: null }),
    }),
    {
      name: "plant-storage",
      partialize: (state) => ({
        plants: state.plants,
        currentPlant: state.currentPlant,
      })
    }
  )
);
