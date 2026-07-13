import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Structure, Model, Product } from '@types/index';
import { generateId } from '@utils/helpers';

interface AppState {
  // Estruturas
  structures: Structure[];
  selectedStructure: Structure | null;
  
  // Modelos
  models: Model[];
  selectedModel: Model | null;
  
  // Produtos
  products: Product[];
  
  // Ações para Estruturas
  addStructure: (structure: Omit<Structure, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateStructure: (id: string, structure: Partial<Structure>) => void;
  deleteStructure: (id: string) => void;
  selectStructure: (structure: Structure | null) => void;
  
  // Ações para Modelos
  addModel: (model: Omit<Model, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateModel: (id: string, model: Partial<Model>) => void;
  deleteModel: (id: string) => void;
  selectModel: (model: Model | null) => void;
  
  // Ações para Produtos
  setProducts: (products: Product[]) => void;
  clearProducts: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Estado inicial
      structures: [],
      selectedStructure: null,
      models: [],
      selectedModel: null,
      products: [],
      
      // Ações para Estruturas
      addStructure: (structureData) => {
        const now = new Date();
        const structure: Structure = {
          ...structureData,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          structures: [...state.structures, structure],
        }));
      },
      
      updateStructure: (id, structureData) => {
        set((state) => ({
          structures: state.structures.map((s) =>
            s.id === id ? { ...s, ...structureData, updatedAt: new Date() } : s
          ),
        }));
      },
      
      deleteStructure: (id) => {
        set((state) => ({
          structures: state.structures.filter((s) => s.id !== id),
          selectedStructure: state.selectedStructure?.id === id ? null : state.selectedStructure,
        }));
      },
      
      selectStructure: (structure) => {
        set({ selectedStructure: structure });
      },
      
      // Ações para Modelos
      addModel: (modelData) => {
        const now = new Date();
        const model: Model = {
          ...modelData,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          models: [...state.models, model],
        }));
      },
      
      updateModel: (id, modelData) => {
        set((state) => ({
          models: state.models.map((m) =>
            m.id === id ? { ...m, ...modelData, updatedAt: new Date() } : m
          ),
        }));
      },
      
      deleteModel: (id) => {
        set((state) => ({
          models: state.models.filter((m) => m.id !== id),
          selectedModel: state.selectedModel?.id === id ? null : state.selectedModel,
        }));
      },
      
      selectModel: (model) => {
        set({ selectedModel: model });
      },
      
      // Ações para Produtos
      setProducts: (products) => {
        set({ products });
      },
      
      clearProducts: () => {
        set({ products: [] });
      },
    }),
    {
      name: 'encarte-creator-storage',
    }
  )
);
