import { defineStore } from 'pinia'

export interface Account {
  id: number
  labelsString: string
  labels?: { text: string }[]
  email: string
  password: string | null
  type: 'ldap' | 'local'
}

export const useUserStore = defineStore('userStore', {
  state: () => ({
    accounts: JSON.parse(localStorage.getItem('accounts') || '[]') as Account[],
  }),

  actions: {
    addAccount(account: Account) {
      this.accounts.push(account)
      this.saveToLocalStorage()
    },
    updateAccount(updated: Account) {
      const index = this.accounts.findIndex((a) => a.id === updated.id)
      if (index !== -1) {
        this.accounts[index] = updated
        this.saveToLocalStorage()
      }
    },
    deleteAccount(id: number) {
      this.accounts = this.accounts.filter((a) => a.id !== id)
      this.saveToLocalStorage()
    },
    saveToLocalStorage() {
      localStorage.setItem('accounts', JSON.stringify(this.accounts))
    },
  },
})
