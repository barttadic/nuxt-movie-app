<template>
  <NuxtLink class="card-link" :to="`/shows/${show.id}`">
    <article class="card">
      <div class="poster">
        <img
          v-if="show.image?.medium"
          :src="show.image.medium"
          :alt="show.name"
          loading="lazy"
        />
        <div v-else>No image</div>
      </div>
      <div class="card-body">
        <h2>{{ show.name }}</h2>
        <p class="rating">
          Rating:
          <span>{{ formatRating(show.rating?.average) }}</span>
        </p>
      </div>
    </article>
  </NuxtLink>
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

const { show } = defineProps<{ show: Show }>()

const formatRating = (rating?: number | null) => {
  if (rating === null || rating === undefined) return 'N/A'
  return rating.toFixed(1)
}
</script>

<style scoped>
.card-link {
  text-decoration: none;
  color: inherit;
  display: inline-block;
}

.card {
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: clamp(160px, 45vw, 210px);
  flex: 0 0 clamp(160px, 45vw, 210px);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
}

.poster {
  aspect-ratio: 210 / 295;
  display: flex;
  align-items: center;
  justify-content: center;
}

.poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-body h2 {
  font-size: 1.1rem;
  line-height: 1.2;
  margin: 0;
  height: calc(1.1rem * 1.2 * 2);
  overflow: hidden;
}

.rating {
  margin: 0;
  color: #475569;
  font-size: 0.95rem;
}

.rating span {
  font-weight: 700;
  color: #0f172a;
}
</style>
