import { computed, ref } from 'vue'
import type { Account } from '@/stores/UserStore'
import { useUserStore } from '@/stores/UserStore'

export function useUserForm() {
  const store = useUserStore()
  const accounts = computed(() => store.accounts)

  const validationErrors = ref<Record<number, string[]>>({})

  function addAccount() {
    const allValid = accounts.value.every((account) => validateAccount(account))
    if (!allValid) {
      return
    }

    const newAccount: Account = {
      id: Date.now(),
      labelsString: '',
      labels: [],
      email: '',
      password: '',
      type: 'local',
    }
    store.addAccount(newAccount)
  }

  function validateAccount(account: Account): boolean {
    const errors: string[] = []

    if (!account.email.trim()) errors.push('Логин обязателен')
    if (account.type === 'local' && (!account.password || !account.password.trim())) {
      errors.push('Пароль обязателен')
    }

    validationErrors.value[account.id] = errors
    return errors.length === 0
  }
  function hasError(id: number, message: string) {
    return validationErrors.value[id]?.includes(message)
  }

  function onBlur(account: Account) {
    if (validateAccount(account)) {
      store.updateAccount(account)
    }
  }

  function parseLabels(account: Account) {
    const value = account.labelsString || ''
    if (!value.trim()) {
      account.labels = []
      return
    }
    account.labels = value
      .split(';')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => ({ text: t }))

    if (validateAccount(account)) {
      store.updateAccount(account)
    }
  }

  function onTypeChange(account: Account) {
    if (account.type === 'ldap') {
      account.password = null
    }
  }
  function deleteAccount(id: number) {
    store.deleteAccount(id)
  }

  return {
    accounts,
    validationErrors,
    addAccount,
    onBlur,
    onTypeChange,
    deleteAccount,
    hasError,
    parseLabels,
  }
}
