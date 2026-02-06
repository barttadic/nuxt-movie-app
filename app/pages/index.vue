<template>
  <div class="page">
    <header class="hero">
      <div>
        <h1>Browse TV shows</h1>
      </div>
      <div class="search">
        <label class="label" for="search">Search</label>
        <input
          id="search"
          v-model="query"
          type="search"
          placeholder="Type a show name..."
        />
        <p class="meta">
          Showing {{ filteredShows.length }} result<span v-if="filteredShows.length !== 1">s</span>
        </p>
      </div>
    </header>

    <section class="content">
      <div v-if="pending" class="status">Loading titles...</div>
      <div v-else-if="error" class="status error">
        We couldn't load the catalog.
      </div>
      <div v-else class="shows">
        <p v-if="pagedShows.length === 0">
          No titles match your search.
        </p>
        <ShowCard v-for="show in pagedShows" :key="show.id" :show="show" />
      </div>

      <nav class="pager">
        <button type="button" :disabled="page === 1" @click="page--">
          Previous
        </button>
        <p>Page {{ page }} of {{ totalPages }}</p>
        <button type="button" :disabled="page === totalPages" @click="page++">
          Next
        </button>
      </nav>
    </section>
  </div>
</template>

<script setup lang="ts">
type Show = {
  id: number
  name: string
  image?: {
    medium?: string | null
    original?: string | null
  } | null
  rating?: {
    average?: number | null
  } | null
}

const query = ref('')
const page = useState<number>('showsPage', () => 1)
const pageSize = 5

const { data, pending, error } = await useFetch<Show[]>(
  'https://api.tvmaze.com/shows',
  { default: () => [] }
)

const normalizedQuery = computed(() => query.value.trim().toLowerCase())
const filteredShows = computed(() => {
  if (!normalizedQuery.value) {
    return data.value
  }
  return data.value.filter((show) =>
    show.name.toLowerCase().includes(normalizedQuery.value)
  )
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredShows.value.length / pageSize))
)

const pagedShows = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredShows.value.slice(start, start + pageSize)
})

watch(query, () => {
  page.value = 1
})

</script>

<style scoped src="~/assets/css/pages/index.css"></style>
