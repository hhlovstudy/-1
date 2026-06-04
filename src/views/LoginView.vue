
<template>
  <section class="auth-wrap">
    <div class="auth-banner">
      <h2>欢迎登录综合网上购物商城</h2>
      <p>手机号、邮箱、微信扫码三种方式登录，购物更便捷。</p>
    </div>

    <div class="auth-card">
      <h3>账号登录</h3>
      <div class="login-tabs">
        <button :class="['tab-btn', { active: mode === 'phone' }]" @click="mode = 'phone'">手机号登录</button>
        <button :class="['tab-btn', { active: mode === 'email' }]" @click="mode = 'email'">邮箱登录</button>
        <button :class="['tab-btn', { active: mode === 'wechat' }]" @click="mode = 'wechat'">微信扫码登录</button>
      </div>

      <div v-if="mode === 'phone'">
        <input v-model="phoneForm.phone" placeholder="请输入手机号" />
        <input v-model="phoneForm.password" type="password" placeholder="请输入密码" />
        <button class="primary-btn" @click="applyLogin">手机号登录</button>
      </div>

      <div v-else-if="mode === 'email'">
        <input v-model="emailForm.email" placeholder="请输入邮箱" />
        <input v-model="emailForm.password" type="password" placeholder="请输入密码" />
        <button class="primary-btn" @click="submitEmail">邮箱登录</button>
      </div>

      <div v-else>
        <div class="wechat-box">
          <div class="wechat-qr">微信扫码区</div>
          <p>演示模式：点击下方按钮模拟扫码登录</p>
          <button class="primary-btn" @click="submitWechat">模拟扫码登录</button>
        </div>
      </div>

      <p class="tips">演示账号：手机号 13800000000，邮箱 demo@mall.com，密码 123456</p>
      <p class="tips">没有账号？<RouterLink to="/register" class="to-link">去注册</RouterLink></p>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { loginByEmail, loginByPhone, loginByWechat } from '../api/mall'
import { useUserStore } from '../store/user'

const router = useRouter()
const userStore = useUserStore()
const mode = ref('phone')

const phoneForm = reactive({
  phone: '13800000000',
  password: '123456'
})

const emailForm = reactive({
  email: 'demo@mall.com',
  password: '123456'
})

const applyLogin = (user) => {
  userStore.setUser(user)
  alert('登录成功')
  router.push('/member')
}

const submitPhone = async () => {
  try {
    const { data } = await loginByPhone(phoneForm)
    applyLogin(data.data)
  } catch (e) {
    alert('手机号登录失败，请检查手机号和密码')
  }
}

const submitEmail = async () => {
  try {
    const { data } = await loginByEmail(emailForm)
    applyLogin(data.data)
  } catch (e) {
    alert('邮箱登录失败，请检查邮箱和密码')
  }
}

const submitWechat = async () => {
  try {
    const { data } = await loginByWechat({ openId: 'wx_demo_0001' })
    applyLogin(data.data)
  } catch (e) {
    alert('微信登录失败，请稍后重试')
  }
}
</script>
