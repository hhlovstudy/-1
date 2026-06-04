<template>
  <section class="auth-wrap">
    <div class="auth-banner">
      <h2>新用户注册</h2>
      <p>使用手机号 + 邮箱完成注册，快速开启购物体验。</p>
    </div>

    <div class="auth-card">
      <h3>注册账号</h3>
      <input v-model="form.username" placeholder="昵称（可选）" />
      <input v-model="form.phone" placeholder="手机号" />
      <input v-model="form.email" placeholder="邮箱" />
      <input v-model="form.password" type="password" placeholder="设置密码（6-20位）" />
      <button class="primary-btn" @click="submit">立即注册</button>
      <p class="tips">已有账号？<RouterLink to="/login" class="to-link">去登录</RouterLink></p>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { register } from '../api/mall'
import { useUserStore } from '../store/user'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: '',
  phone: '',
  email: '',
  password: ''
})

const submit = async () => {
  try {
    const { data } = await register(form)
    userStore.setUser(data.data)
    alert('注册成功，已自动登录')
    router.push('/member')
  } catch (e) {
    const msg = e?.response?.data?.message || '注册失败，请检查信息是否正确'
    alert(msg)
  }
}
</script>
