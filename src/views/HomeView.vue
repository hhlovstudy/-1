<template>
  <section>
    <div class="hero-grid">
      <aside class="category-menu">
        <h3>全部商品分类</h3>
        <ul>
          <li>家用电器</li>
          <li>手机数码</li>
          <li>电脑办公</li>
          <li>服饰内衣</li>
          <li>食品生鲜</li>
          <li>家居家装</li>
          <li>运动户外</li>
          <li>美妆护肤</li>
          <li>母婴玩具</li>
          <li>图书文娱</li>
        </ul>
      </aside>

      <div class="hero-banner">
        <div class="banner-main">
          <p class="banner-tag">限时活动</p>
          <h2>品牌狂欢日 满199减30</h2>
          <p>精选热销爆款，每日10点/20点上新，会员叠加券更优惠。</p>
        </div>
        <div class="banner-sub">
          <div class="sub-card">新人专享礼包</div>
          <div class="sub-card">家电以旧换新</div>
          <div class="sub-card">PLUS会员日</div>
        </div>
      </div>

      <aside class="quick-panel">
        <div class="quick-title">快捷服务</div>
        <RouterLink class="quick-item" to="/member">会员中心</RouterLink>
        <div class="quick-item">话费充值</div>
        <div class="quick-item">机票酒店</div>
        <div class="quick-item">生活缴费</div>
      </aside>
    </div>

    <section class="floor-section">
      <div class="floor-head">
        <h3>精选好货</h3>
        <span>实时库存 · 立即下单</span>
      </div>
      <div class="product-grid">
        <article class="product-card" v-for="item in products" :key="item.id" @mouseenter.once="recordBrowse(item)" @click="recordBrowse(item)">
          <div class="product-cover">{{ item.category }}</div>
          <h4>{{ item.name }}</h4>
          <p class="product-desc">{{ item.description }}</p>
          <div class="product-meta">
            <span class="price">¥{{ item.price }}</span>
            <span class="stock">库存 {{ item.stock }}</span>
          </div>
          <button class="buy-btn" @click.stop="buy(item)">加入购买</button>
        </article>
      </div>
    </section>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { fetchProducts, createOrder, addBrowseRecord } from '../api/mall'
import { useUserStore } from '../store/user'

const products = ref([])
const userStore = useUserStore()

const loadData = async () => {
  const { data } = await fetchProducts()
  products.value = data.data || []
}

const buy = async (item) => {
  if (!userStore.userInfo) {
    alert('请先登录（演示账号：demo / 123456）')
    return
  }

  await createOrder({
    userId: userStore.userInfo.id,
    productId: item.id,
    quantity: 1
  })
  alert('下单成功')
  loadData()
}

const recordBrowse = async (item) => {
  if (!userStore.userInfo) return
  await addBrowseRecord({
    userId: userStore.userInfo.id,
    productId: item.id,
    productName: item.name,
    productCategory: item.category
  }).catch(() => {})
}

onMounted(loadData)
</script>
