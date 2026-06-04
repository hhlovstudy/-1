import request from './request'

export function fetchProducts() {
  return request.get('/products')
}

export function register(data) {
  return request.post('/users/register', data)
}

export function loginByPhone(data) {
  return request.post('/users/login/phone', data)
}

export function loginByEmail(data) {
  return request.post('/users/login/email', data)
}

export function loginByWechat(data) {
  return request.post('/users/login/wechat', data)
}

export function createOrder(data) {
  return request.post('/orders', data)
}

export function fetchOrdersByUser(userId) {
  return request.get(`/orders/user/${userId}`)
}

export function fetchMemberProfile(userId) {
  return request.get(`/members/${userId}`)
}

export function updateMemberProfile(userId, data) {
  return request.put(`/members/${userId}`, data)
}

export function fetchMemberAddresses(userId) {
  return request.get(`/members/${userId}/addresses`)
}

export function addMemberAddress(data) {
  return request.post('/members/addresses', data)
}

export function updateMemberAddress(id, data) {
  return request.put(`/members/addresses/${id}`, data)
}

export function deleteMemberAddress(id) {
  return request.delete(`/members/addresses/${id}`)
}

export function setDefaultMemberAddress(id) {
  return request.put(`/members/addresses/${id}/default`)
}

export function fetchBrowseRecords(userId) {
  return request.get(`/members/${userId}/browse-records`)
}

export function addBrowseRecord(data) {
  return request.post('/members/browse-records', data)
}
