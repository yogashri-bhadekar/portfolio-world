import { create } from 'zustand'

const useStore = create((set) => ({
  activeProject: null,
  setActiveProject: (project) => set({ activeProject: project }),
}))

export default useStore