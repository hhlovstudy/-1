<template>
  <section class="member-page member-page--modern" v-if="userStore.isLoggedIn">
    <div class="member-hero member-hero--modern">
      <div class="member-hero-main">
        <div class="member-avatar">{{ avatarText }}</div>
        <div class="member-copy">
          <h2>会员中心</h2>
          <p>个人资料、成长值、地址簿、浏览记录与订单记录统一管理。</p>
          <div class="member-chip-row">
            <span class="status-chip" :class="profile.phone ? 'ok' : 'warn'">{{ profile.phone ? '手机号已绑定' : '手机号未绑定' }}</span>
            <span class="status-chip" :class="profile.email ? 'ok' : 'warn'">{{ profile.email ? '邮箱已绑定' : '邮箱未绑定' }}</span>
            <span class="status-chip ok">{{ profile.memberLevel || '注册会员' }}</span>
          </div>
        </div>
      </div>

      <div class="member-metric-grid">
        <div class="metric-card">
          <span>积分</span>
          <strong>{{ profile.points || 0 }}</strong>
        </div>
        <div class="metric-card">
          <span>成长值</span>
          <strong>{{ profile.growthValue || 0 }}</strong>
        </div>
      </div>
    </div>

    <div class="member-grid member-grid--modern">
      <section class="member-card member-card--soft">
        <div class="section-head">
          <h3>基本个人信息</h3>
          <button class="text-btn" @click="toggleProfileEdit">{{ editingProfile ? '取消编辑' : '编辑资料' }}</button>
        </div>

        <form v-if="editingProfile" class="profile-form" @submit.prevent="submitProfile">
          <div class="field">
            <label class="field-label">昵称</label>
            <input v-model="profileForm.username" class="field-input" placeholder="请输入昵称" />
          </div>
          <div class="field">
            <label class="field-label">手机号</label>
            <input v-model="profileForm.phone" class="field-input" placeholder="请输入手机号" />
          </div>
          <div class="field field--span2">
            <label class="field-label">邮箱</label>
            <input v-model="profileForm.email" class="field-input" placeholder="请输入邮箱" />
          </div>
          <div class="form-actions form-actions--compact field--span2">
            <button class="primary-btn" type="submit">保存资料</button>
            <button class="sub-btn" type="button" @click="cancelProfileEdit">取消</button>
          </div>
        </form>

        <div v-else class="profile-summary">
          <div class="summary-row"><span>昵称</span><strong>{{ profile.username }}</strong></div>
          <div class="summary-row"><span>手机号</span><strong>{{ profile.phone || '未绑定' }}</strong></div>
          <div class="summary-row"><span>邮箱</span><strong>{{ profile.email || '未绑定' }}</strong></div>
          <div class="summary-row"><span>微信</span><strong>{{ profile.wechatOpenId || '未绑定' }}</strong></div>
        </div>
      </section>

      <section class="member-card member-card--soft">
        <div class="section-head">
          <h3>会员等级 / 成长值</h3>
          <span>{{ profile.nextLevel || '已达最高等级' }}</span>
        </div>
        <div class="level-box level-box--modern">
          <div class="level-name">{{ profile.memberLevel || '注册会员' }}</div>
          <div class="level-desc">成长值：{{ profile.growthValue || 0 }}</div>
          <div class="level-desc">下一等级：{{ profile.nextLevel || '已达最高等级' }}（还差 {{ profile.nextLevelNeed || 0 }}）</div>
          <div class="growth-bar">
            <div class="growth-inner" :style="{ width: progressWidth }"></div>
          </div>
        </div>
      </section>
    </div>

    <section class="member-card member-card--soft">
      <div class="section-head">
        <h3>收货地址管理</h3>
        <span>{{ editingAddressId ? '编辑中' : '新增地址' }}</span>
      </div>

      <form class="address-form address-form--grid" @submit.prevent="submitAddress">
        <div class="field">
          <label class="field-label">收货人</label>
          <input v-model="addressForm.receiverName" class="field-input" placeholder="请输入收货人姓名" />
        </div>
        <div class="field">
          <label class="field-label">手机号</label>
          <input v-model="addressForm.receiverPhone" class="field-input" placeholder="请输入手机号" />
        </div>
        <div class="field">
          <label class="field-label">省份</label>
          <select v-model="addressForm.provinceCode" class="field-select" @change="handleProvinceChange">
            <option value="">请选择省份</option>
            <option v-for="province in provinceOptions" :key="province.code" :value="province.code">{{ province.name }}</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label">城市</label>
          <select v-model="addressForm.cityCode" class="field-select" :disabled="!addressForm.provinceCode" @change="handleCityChange">
            <option value="">请选择城市</option>
            <option v-for="city in cityOptions" :key="city.code" :value="city.code">{{ city.name }}</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label">区县</label>
          <select v-model="addressForm.districtCode" class="field-select" :disabled="!addressForm.cityCode" @change="handleDistrictChange">
            <option value="">请选择区县</option>
            <option v-for="district in districtOptions" :key="district.code" :value="district.code">{{ district.name }}</option>
          </select>
        </div>
        <div class="field field--span2">
          <label class="field-label">详细地址</label>
          <input v-model="addressForm.detailAddress" class="field-input" placeholder="请输入街道、门牌号等详细信息" />
        </div>
        <label class="check-line field--span2">
          <input type="checkbox" v-model="addressForm.defaultAddress" /> 设为默认地址
        </label>
        <div class="form-actions field--span2">
          <button class="primary-btn" type="submit">{{ editingAddressId ? '保存修改' : '新增地址' }}</button>
          <button class="sub-btn" type="button" v-if="editingAddressId" @click="cancelAddressEdit">取消编辑</button>
        </div>
      </form>

      <div class="address-list" v-if="addresses.length">
        <article class="address-item address-item--modern" v-for="item in addresses" :key="item.id">
          <div class="address-main">
            <div class="address-topline">
              <strong>{{ item.receiverName }}</strong>
              <span>{{ item.receiverPhone }}</span>
              <span class="default-tag" v-if="item.defaultAddress">默认</span>
            </div>
            <p>{{ item.province }} {{ item.city }} {{ item.district }} {{ item.detailAddress }}</p>
          </div>
          <div class="address-actions">
            <button class="text-btn" @click="startEdit(item)">编辑</button>
            <button class="text-btn" @click="removeAddress(item.id)">删除</button>
            <button class="text-btn" v-if="!item.defaultAddress" @click="makeDefault(item.id)">设为默认</button>
          </div>
        </article>
      </div>
      <div v-else class="empty-box">暂无收货地址</div>
    </section>

    <div class="member-grid member-grid--modern">
      <section class="member-card member-card--soft">
        <div class="section-head">
          <h3>浏览记录</h3>
          <span>{{ browseRecords.length }} 条</span>
        </div>
        <div v-if="browseRecords.length" class="record-list">
          <div class="list-row" v-for="item in browseRecords" :key="item.id">
            <div>
              <strong>{{ item.productName }}</strong>
              <p>{{ item.productCategory }}</p>
            </div>
            <span>{{ item.browseTime }}</span>
          </div>
        </div>
        <div v-else class="empty-box">暂无浏览记录</div>
      </section>

      <section class="member-card member-card--soft">
        <div class="section-head">
          <h3>订单记录</h3>
          <span>{{ orders.length }} 笔</span>
        </div>
        <div v-if="orders.length" class="record-list">
          <div class="list-row" v-for="item in orders" :key="item.id">
            <div>
              <strong>订单 {{ item.id }}</strong>
              <p>{{ item.createTime }}</p>
            </div>
            <span>¥{{ item.totalAmount }}</span>
          </div>
        </div>
        <div v-else class="empty-box">暂无订单记录</div>
      </section>
    </div>
  </section>

  <section class="empty-box" v-else>
    请先登录后查看会员信息。
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import levelData from 'province-city-china/dist/level.json'
import { useUserStore } from '../store/user'
import {
  fetchMemberProfile,
  fetchMemberAddresses,
  fetchBrowseRecords,
  fetchOrdersByUser,
  addMemberAddress,
  updateMemberAddress,
  deleteMemberAddress,
  setDefaultMemberAddress,
  updateMemberProfile
} from '../api/mall'

const MUNICIPALITY_PREFIX = new Set(['11', '12', '31', '50'])

const userStore = useUserStore()
const profile = ref({})
const addresses = ref([])
const browseRecords = ref([])
const orders = ref([])
const editingProfile = ref(false)
const editingAddressId = ref(null)
const profileForm = reactive({
  username: '',
  phone: '',
  email: ''
})
const addressForm = reactive({
  receiverName: '',
  receiverPhone: '',
  province: '',
  city: '',
  district: '',
  detailAddress: '',
  defaultAddress: false,
  provinceCode: '',
  cityCode: '',
  districtCode: ''
})

const provinceOptions = computed(() => levelData.map((item) => ({ code: item.code, name: item.name })))

const selectedProvince = computed(() => levelData.find((item) => item.code === addressForm.provinceCode))
const isMunicipality = computed(() => MUNICIPALITY_PREFIX.has((addressForm.provinceCode || '').slice(0, 2)))

const cityOptions = computed(() => {
  if (!selectedProvince.value) return []
  if (isMunicipality.value) {
    return [{ code: `${selectedProvince.value.code}-city`, name: selectedProvince.value.name }]
  }
  return (selectedProvince.value.children || []).map((city) => ({ code: city.code, name: city.name }))
})

const selectedCity = computed(() => {
  if (!selectedProvince.value) return null
  if (isMunicipality.value) {
    return { code: `${selectedProvince.value.code}-city`, name: selectedProvince.value.name, children: selectedProvince.value.children || [] }
  }
  return (selectedProvince.value.children || []).find((item) => item.code === addressForm.cityCode) || null
})

const districtOptions = computed(() => {
  if (!selectedCity.value) return []
  return (selectedCity.value.children || []).map((district) => ({ code: district.code, name: district.name }))
})

const avatarText = computed(() => {
  const text = profile.value.username || userStore.userInfo?.username || '会员'
  return text.slice(0, 1)
})

const progressWidth = computed(() => {
  const min = Number(profile.value.levelMinGrowth || 0)
  const max = Number(profile.value.levelMaxGrowth || 0)
  const current = Number(profile.value.growthValue || 0)
  if (max <= min) return '100%'
  const percent = Math.max(0, Math.min(100, ((current - min) / (max - min)) * 100))
  return `${percent}%`
})

const fillProfileForm = () => {
  profileForm.username = profile.value.username || ''
  profileForm.phone = profile.value.phone || ''
  profileForm.email = profile.value.email || ''
}

const syncAddressNamesByCode = () => {
  const province = provinceOptions.value.find((item) => item.code === addressForm.provinceCode)
  const city = cityOptions.value.find((item) => item.code === addressForm.cityCode)
  const district = districtOptions.value.find((item) => item.code === addressForm.districtCode)

  addressForm.province = province?.name || ''
  addressForm.city = city?.name || ''
  addressForm.district = district?.name || ''
}

const tryFillAddressCodesByName = (item = {}) => {
  const province = provinceOptions.value.find((p) => p.name === (item.province || ''))
  addressForm.provinceCode = province?.code || ''

  const cityList = cityOptions.value
  const city = cityList.find((c) => c.name === (item.city || '')) || (isMunicipality.value ? cityList[0] : null)
  addressForm.cityCode = city?.code || ''

  const district = districtOptions.value.find((d) => d.name === (item.district || ''))
  addressForm.districtCode = district?.code || ''
}

const fillAddressForm = (item = {}) => {
  addressForm.receiverName = item.receiverName || ''
  addressForm.receiverPhone = item.receiverPhone || ''
  addressForm.detailAddress = item.detailAddress || ''
  addressForm.defaultAddress = !!item.defaultAddress
  addressForm.province = item.province || ''
  addressForm.city = item.city || ''
  addressForm.district = item.district || ''

  addressForm.provinceCode = ''
  addressForm.cityCode = ''
  addressForm.districtCode = ''
  tryFillAddressCodesByName(item)
  syncAddressNamesByCode()
}

const resetAddressForm = () => {
  fillAddressForm()
  editingAddressId.value = null
}

const toggleProfileEdit = () => {
  editingProfile.value = !editingProfile.value
  if (editingProfile.value) fillProfileForm()
}

const cancelProfileEdit = () => {
  editingProfile.value = false
  fillProfileForm()
}

const handleProvinceChange = () => {
  addressForm.cityCode = ''
  addressForm.districtCode = ''
  if (isMunicipality.value && cityOptions.value.length > 0) {
    addressForm.cityCode = cityOptions.value[0].code
  }
  syncAddressNamesByCode()
}

const handleCityChange = () => {
  addressForm.districtCode = ''
  syncAddressNamesByCode()
}

const handleDistrictChange = () => {
  syncAddressNamesByCode()
}

const load = async () => {
  if (!userStore.userInfo) return
  const userId = userStore.userInfo.id
  const [profileRes, addressRes, browseRes, orderRes] = await Promise.all([
    fetchMemberProfile(userId),
    fetchMemberAddresses(userId),
    fetchBrowseRecords(userId),
    fetchOrdersByUser(userId)
  ])
  profile.value = profileRes.data.data || {}
  userStore.setUser(profile.value)
  addresses.value = addressRes.data.data || []
  browseRecords.value = browseRes.data.data || []
  orders.value = orderRes.data.data || []
  fillProfileForm()
}

const submitProfile = async () => {
  const { data } = await updateMemberProfile(userStore.userInfo.id, profileForm)
  profile.value = data.data || {}
  userStore.setUser(profile.value)
  fillProfileForm()
  editingProfile.value = false
  alert('个人信息已更新')
}

const submitAddress = async () => {
  syncAddressNamesByCode()
  if (!addressForm.province || !addressForm.city || !addressForm.district) {
    alert('请完整选择省市区')
    return
  }

  const payload = {
    userId: userStore.userInfo.id,
    receiverName: addressForm.receiverName,
    receiverPhone: addressForm.receiverPhone,
    province: addressForm.province,
    city: addressForm.city,
    district: addressForm.district,
    detailAddress: addressForm.detailAddress,
    defaultAddress: addressForm.defaultAddress
  }

  if (editingAddressId.value) {
    await updateMemberAddress(editingAddressId.value, payload)
    alert('地址修改成功')
  } else {
    await addMemberAddress(payload)
    alert('地址新增成功')
  }
  resetAddressForm()
  await load()
}

const startEdit = (item) => {
  editingAddressId.value = item.id
  fillAddressForm(item)
}

const cancelAddressEdit = () => {
  resetAddressForm()
}

const removeAddress = async (id) => {
  await deleteMemberAddress(id)
  alert('地址删除成功')
  await load()
}

const makeDefault = async (id) => {
  await setDefaultMemberAddress(id)
  alert('默认地址已更新')
  await load()
}

onMounted(() => {
  load()
})
</script>
