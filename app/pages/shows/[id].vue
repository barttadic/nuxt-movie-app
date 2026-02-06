<template>
  <div class="detail-page">
    <header class="detail-hero">
      <NuxtLink to="/" class="back-link"><- Back to catalog</NuxtLink>
      <div v-if="pending" class="status">Loading show...</div>
      <div v-else-if="error" class="status error">
        We couldn't load this show. <NuxtLink to="/">Return home</NuxtLink>
      </div>
      <div v-else class="hero-content">
        <div class="hero-media">
          <img
            v-if="show?.image?.medium"
            :src="show?.image?.medium"
            :alt="show?.name"
          />
          <div v-else>No image</div>
        </div>
        <div class="hero-text">
          <h1>{{ show?.name }}</h1>
          <p class="rating">
            Rating:
            <span>{{ formatRating(show?.rating?.average) }}</span>
          </p>
          <p class="genres">
            Genres:
            <span>{{ genresText }}</span>
          </p>
          <div class="purchase">
            <button type="button" class="buy-button" :disabled="isOrdering" @click="buyShow">
              {{ isOrdering ? 'Processing...' : 'Buy' }}
            </button>
            <p v-if="orderId" class="order-success">
              Order #{{ orderId }} created.
            </p>
            <p v-else-if="orderError" class="order-error">
              {{ orderError }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <section v-if="!pending && !error" class="summary">
      <h2>Summary</h2>
      <div class="summary-text" v-html="summaryHtml"></div>
    </section>
  </div>
</template>

<script setup lang="ts">
type ShowDetail = {
  id: number
  name: string
  summary?: string | null
  genres?: string[]
  image?: {
    medium?: string | null
    original?: string | null
  } | null
  rating?: {
    average?: number | null
  } | null
}

const route = useRoute()

const { data: show, pending, error } = await useFetch<ShowDetail>(
  () => `https://api.tvmaze.com/shows/${route.params.id}`
)

const formatRating = (rating?: number | null) => {
  if (rating === null || rating === undefined) return 'N/A'
  return rating.toFixed(1)
}

const genresText = computed(() => {
  const genres = show.value?.genres ?? []
  return genres.length ? genres.join(', ') : 'No genres listed'
})

const summaryHtml = computed(() => {
  if (!show.value?.summary) return '<p>No summary available.</p>'
  return show.value.summary
})

const isOrdering = ref(false)
const orderId = ref<number | null>(null)
const orderError = ref('')

const buyShow = async () => {
  orderError.value = ''
  orderId.value = null
  isOrdering.value = true

  try {
    const response = await $fetch<{ id: number }>('/api/orders', {
      method: 'POST'
    })
    orderId.value = response.id
  } catch (err) {
    orderError.value = 'Order failed. Please try again.'
  } finally {
    isOrdering.value = false
  }
}
</script>

<style scoped src="~/assets/css/pages/show.css"></style>

