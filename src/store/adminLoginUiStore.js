import { create } from 'zustand';

function createInitialForm() {
  return {
    username: '',
    password: '',
  };
}

export const useAdminLoginUiStore = create((set) => ({
  form: createInitialForm(),
  isLoading: false,
  showPassword: false,
  setField: (field, value) =>
    set((state) => ({
      form: {
        ...state.form,
        [field]: value,
      },
    })),
  setIsLoading: (isLoading) => set({ isLoading }),
  toggleShowPassword: () => set((state) => ({ showPassword: !state.showPassword })),
  reset: () => set({ form: createInitialForm(), isLoading: false, showPassword: false }),
}));
