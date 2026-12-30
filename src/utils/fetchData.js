export const EXERCISE_DB_URL = 'https://exercisedb.p.rapidapi.com'
export const YOUTUBE_SEARCH_URL =
  'https://youtube-search-and-download.p.rapidapi.com'

const getApiKey = () => import.meta.env.VITE_RAPID_API_KEY?.trim()

export const getExerciseOptions = () => ({
  method: 'GET',
  headers: {
    'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
    'X-RapidAPI-Key': getApiKey() || '',
  },
})

export const getYoutubeOptions = () => ({
  method: 'GET',
  headers: {
    'X-RapidAPI-Host': 'youtube-search-and-download.p.rapidapi.com',
    'X-RapidAPI-Key': getApiKey() || '',
  },
})

// Keep static option exports for backwards compatibility during refactor
export const exerciseOptions = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
    'X-RapidAPI-Key': getApiKey() || '',
  },
}

export const youtubeOptions = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Host': 'youtube-search-and-download.p.rapidapi.com',
    'X-RapidAPI-Key': getApiKey() || '',
  },
}

const responseCache = new Map()

export const clearApiCache = () => {
  responseCache.clear()
}

export const fetchData = async (
  url,
  options = {},
  { signal, useCache = true } = {}
) => {
  if (!getApiKey()) {
    throw new Error(
      'Missing VITE_RAPID_API_KEY. Add your RapidAPI key to .env.local and restart the dev server.'
    )
  }

  if (useCache && responseCache.has(url)) {
    return responseCache.get(url)
  }

  const response = await fetch(url, { ...options, signal })

  if (!response.ok) {
    let errorDetail = ''
    try {
      const text = await response.text()
      errorDetail = text ? ` — ${text.slice(0, 160)}` : ''
    } catch {
      // ignore body read errors
    }

    if (response.status === 401 || response.status === 403) {
      throw new Error(
        `API authentication failed (HTTP ${response.status}). Check your RapidAPI key and subscription.`
      )
    }
    if (response.status === 429) {
      throw new Error(
        'API rate limit reached (HTTP 429). Please wait a moment and try again.'
      )
    }
    throw new Error(
      `Request failed (HTTP ${response.status})${errorDetail}`
    )
  }

  const data = await response.json()

  if (useCache) {
    responseCache.set(url, data)
  }

  return data
}

export const fetchBodyPartList = async (signal) => {
  const data = await fetchData(
    `${EXERCISE_DB_URL}/exercises/bodyPartList`,
    getExerciseOptions(),
    { signal }
  )
  return Array.isArray(data) ? data : []
}

export const fetchExercises = async (
  bodyPart = 'all',
  limit = 100,
  signal
) => {
  const query = `limit=${encodeURIComponent(limit)}&offset=0`
  const url =
    bodyPart === 'all'
      ? `${EXERCISE_DB_URL}/exercises?${query}`
      : `${EXERCISE_DB_URL}/exercises/bodyPart/${encodeURIComponent(
          bodyPart
        )}?${query}`

  const data = await fetchData(url, getExerciseOptions(), { signal })
  return Array.isArray(data) ? data : []
}

export const searchExercisesByName = async (query, limit = 100, signal) => {
  const trimmed = String(query || '').trim().toLowerCase()
  if (!trimmed) return []

  const allExercises = await fetchExercises('all', limit, signal)
  return allExercises.filter(
    (exercise) =>
      exercise?.name?.toLowerCase().includes(trimmed) ||
      exercise?.target?.toLowerCase().includes(trimmed) ||
      exercise?.equipment?.toLowerCase().includes(trimmed) ||
      exercise?.bodyPart?.toLowerCase().includes(trimmed)
  )
}

export const fetchExerciseById = async (id, signal) => {
  if (!id) throw new Error('Exercise ID is required.')
  const data = await fetchData(
    `${EXERCISE_DB_URL}/exercises/exercise/${encodeURIComponent(id)}`,
    getExerciseOptions(),
    { signal }
  )
  if (!data || typeof data !== 'object' || !data.id) {
    throw new Error('Exercise not found.')
  }
  return data
}

export const fetchExercisesByTarget = async (target, limit = 20, signal) => {
  if (!target) return []
  const data = await fetchData(
    `${EXERCISE_DB_URL}/exercises/target/${encodeURIComponent(
      target
    )}?limit=${encodeURIComponent(limit)}&offset=0`,
    getExerciseOptions(),
    { signal }
  )
  return Array.isArray(data) ? data : []
}

export const fetchExercisesByEquipment = async (
  equipment,
  limit = 20,
  signal
) => {
  if (!equipment) return []
  const data = await fetchData(
    `${EXERCISE_DB_URL}/exercises/equipment/${encodeURIComponent(
      equipment
    )}?limit=${encodeURIComponent(limit)}&offset=0`,
    getExerciseOptions(),
    { signal }
  )
  return Array.isArray(data) ? data : []
}

export const fetchExerciseVideos = async (name, signal) => {
  if (!name) return []
  const data = await fetchData(
    `${YOUTUBE_SEARCH_URL}/search?query=${encodeURIComponent(
      `${name} exercise`
    )}`,
    getYoutubeOptions(),
    { signal }
  )

  const contents = Array.isArray(data?.contents) ? data.contents : []
  return contents
    .map((item) => item?.video)
    .filter(
      (video) =>
        video &&
        typeof video.videoId === 'string' &&
        video.videoId.length > 0 &&
        Array.isArray(video.thumbnails) &&
        video.thumbnails[0]?.url
    )
    .map((video) => ({
      videoId: video.videoId,
      title: video.title || 'Exercise video',
      channelName: video.channelName || '',
      thumbnail: video.thumbnails[0].url,
    }))
}
