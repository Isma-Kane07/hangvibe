import {create} from "zustand";

export const useThemeStore = create((set) => ({
    theme: localStorage.getItem("hangvibe-theme") || "coffee",
    setTheme: (theme) => {
        localStorage.setItem("hangvibe-theme", theme);
        set({theme})
    },
}));