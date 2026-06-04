<template>
  <div class="page-shell">
    <header class="topbar">
      <div class="container topbar-inner">
        <div class="topbar-left">欢迎来到综合网上购物商城</div>
        <div class="topbar-right">
          <RouterLink to="/" class="top-link">首页</RouterLink>
          <RouterLink to="/member" class="top-link" v-if="userStore.isLoggedIn">会员中心</RouterLink>
          <RouterLink to="/orders" class="top-link">我的订单</RouterLink>
          <RouterLink to="/login" class="top-link" v-if="!userStore.isLoggedIn">登录</RouterLink>
          <RouterLink to="/register" class="top-link" v-if="!userStore.isLoggedIn">注册</RouterLink>
          <button class="link-btn" v-else @click="logout">退出</button>
        </div>
      </div>
    </header>

    <div class="search-wrap">
      <div class="container search-inner">
        <RouterLink to="/" class="brand">综合网购</RouterLink>
        <div class="search-box">
          <input type="text" placeholder="搜索商品、品牌、优惠" />
          <button>搜索</button>
        </div>
        <div class="user-mini" v-if="userStore.isLoggedIn">
          {{ userStore.userInfo.username || userStore.userInfo.phone || userStore.userInfo.email }}
        </div>
        <RouterLink class="user-mini" to="/login" v-else>请登录</RouterLink>
      </div>
    </div>

    <nav class="main-nav">
      <div class="container nav-inner">
        <RouterLink to="/" class="nav-item">首页</RouterLink>
        <RouterLink to="/member" class="nav-item">会员中心</RouterLink>
        <RouterLink to="/orders" class="nav-item">订单中心</RouterLink>
        <a href="#" class="nav-item">秒杀</a>
        <a href="#" class="nav-item">优惠券</a>
        <a href="#" class="nav-item">数码</a>
      </div>
    </nav>

    <main class="container main-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useUserStore } from './store/user'

const userStore = useUserStore()

const logout = () => {
  userStore.clearUser()
}
</script>
