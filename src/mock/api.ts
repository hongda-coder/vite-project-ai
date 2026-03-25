import { dashboardStats, medicines, orders, priceStrategies, stores, users } from './data'

const wait = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getDashboardStats() {
  await wait()
  return dashboardStats
}

export async function getMedicines() {
  await wait()
  return medicines
}

export async function getOrders() {
  await wait()
  return orders
}

export async function getUsers() {
  await wait()
  return users
}

export async function getStores() {
  await wait()
  return stores
}

export async function getPriceStrategies() {
  await wait()
  return priceStrategies
}
