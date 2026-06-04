<template>
  <section class="orders-page">
    <div class="floor-head">
      <h3>我的订单</h3>
      <span>订单状态实时更新</span>
    </div>

    <div class="empty-box" v-if="!userStore.userInfo">
      请先登录后查看订单。
    </div>

    <div v-else-if="orders.length === 0" class="empty-box">
      暂无订单，去首页挑选商品吧。
    </div>

    <div v-else class="orders-list">
      <article class="order-card" v-for="order in orders" :key="order.id">
        <div>
          <p class="order-no">订单号：{{ order.id }}</p>
          <p class="order-time">创建时间：{{ order.createTime }}</p>
        </div>
        <div>
          <p class="order-amount">¥{{ order.totalAmount }}</p>
          <p class="order-status">{{ order.status }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { fetchOrdersByUser } from '../api/mall'
import { useUserStore } from '../store/user'

const userStore = useUserStore()
const orders = ref([])

const loadOrders = async () => {
  if (!userStore.userInfo) return
  const { data } = await fetchOrdersByUser(userStore.userInfo.id)
  orders.value = data.data || []
}

onMounted(loadOrders)
</script>
