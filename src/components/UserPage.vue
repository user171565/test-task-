<template>
  <main class="user-form">
    <h1 class="visually-hidden">Форма учетных записей</h1>
    <form class="user-forms">
      <header class="user-forms-header">
        <h2 class="user-forms-header">
          Учётные записи
          <el-button class="buttonAdd" type="primary" @click="addAccount" circle>
            <span>+</span>
          </el-button>
        </h2>
      </header>

      <p class="hint" v-if="accounts.length > 0">
        Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
      </p>

      <div class="accounts">
        <div class="labels-wrapper" v-if="accounts.length > 0">
          <span>Метки</span>
          <span>Тип записи</span>
          <span>Логин</span>
          <span>Пароль</span>
        </div>
        <div v-for="account in accounts" :key="account.id" class="account-card">
          <el-form-item class="account-card-elements">
            <el-input
              v-model="account.labelsString"
              placeholder="Введите метки через ;"
              maxlength="50"
              @blur="parseLabels(account)"
            />
          </el-form-item>
          <el-form-item class="account-card-elements">
            <el-select
              v-model="account.type"
              placeholder="Выберите тип"
              @change="onTypeChange(account)"
            >
              <el-option label="LDAP" value="ldap" />
              <el-option label="Локальная" value="local" />
            </el-select>
          </el-form-item>
          <el-form-item
            class="account-card-elements"
            :style="account.type !== 'local' ? 'grid-column: 3/5;' : ''"
          >
            <el-input
              v-model="account.email"
              maxlength="100"
              :class="{ error: hasError(account.id, 'Логин обязателен') }"
              @blur="onBlur(account)"
              placeholder="Введите логин"
            />
          </el-form-item>

          <el-form-item v-if="account.type === 'local'" class="account-card-elements">
            <el-input
              v-model="account.password"
              maxlength="100"
              :class="{ error: hasError(account.id, 'Пароль обязателен') }"
              type="password"
              show-password
              @blur="onBlur(account)"
              placeholder="Введите пароль"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="danger" @click="deleteAccount(account.id)"> Удалить </el-button>
          </el-form-item>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup lang="ts">
import { useUserForm } from './UserPageLogic'
import './UserPageStyle.scss'
const { accounts, addAccount, onBlur, onTypeChange, deleteAccount, hasError, parseLabels } =
  useUserForm()
</script>
