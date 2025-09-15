// useUserStore.js
import { create } from 'zustand';

export const useUserStore = create((set, get) => ({  // 👈 Accept "get" here
    users: [],
    loading: false,
    error: null,

    // Actions
    fetchUsers: async () => {
        set({ loading: true, error: null });
        try {
            const res = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!res.ok) throw new Error('Failed to fetch');
            const data = await res.json();
            set({ users: data, loading: false });
        } catch (err) {
            set({ error: err.message, loading: false });
        }
    },

    addUser: (user) => set((state) => ({
        users: [...state.users, user]
    })),

    deleteUser: (id) => set((state) => ({
        users: state.users.filter(user => user.id !== id)
    })),

    // Bonus: search inside store
    setSearchTerm: (term) => set({ searchTerm: term }),

    // ✅ Derived state — computed inside store
    getFilteredUsers: () => {
        const { users, searchTerm } = get();
        if (!searchTerm) return users;
        return users.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    },

    //   getFilteredUsers: (state) => {
    //     if (!state.searchTerm) return state.users;
    //     return state.users.filter(user =>
    //       user.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
    //       user.email.toLowerCase().includes(state.searchTerm.toLowerCase())
    //     );
    //   }
}));