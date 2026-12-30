import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  clearApiCache,
  fetchData,
  fetchExercises,
  fetchExerciseVideos,
} from '../fetchData'

describe('fetchData helpers', () => {
  const originalFetch = global.fetch

  beforeEach(() => {
    clearApiCache()
    vi.stubEnv('VITE_RAPID_API_KEY', 'test-api-key')
  })

  afterEach(() => {
    global.fetch = originalFetch
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('returns parsed JSON on HTTP 200 and caches repeat GET requests', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: '0001', name: 'push up' }],
    })
    global.fetch = mockFetch

    const url = 'https://exercisedb.p.rapidapi.com/exercises?limit=10'
    const first = await fetchData(url)
    const second = await fetchData(url)

    expect(first).toEqual([{ id: '0001', name: 'push up' }])
    expect(second).toEqual(first)
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('throws clear error messages for HTTP 401, 429, and 500 responses', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 401,
      text: async () => 'Unauthorized',
    })
    await expect(
      fetchData('https://exercisedb.p.rapidapi.com/err-401', {}, { useCache: false })
    ).rejects.toThrow(/authentication failed/i)

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 429,
      text: async () => 'Too Many Requests',
    })
    await expect(
      fetchData('https://exercisedb.p.rapidapi.com/err-429', {}, { useCache: false })
    ).rejects.toThrow(/rate limit/i)

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: async () => 'Server error',
    })
    await expect(
      fetchData('https://exercisedb.p.rapidapi.com/err-500', {}, { useCache: false })
    ).rejects.toThrow(/HTTP 500/)
  })

  it('includes explicit limit and offset query parameters in fetchExercises', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    })
    global.fetch = mockFetch

    await fetchExercises('chest', 50)
    expect(mockFetch).toHaveBeenCalledTimes(1)
    expect(mockFetch.mock.calls[0][0]).toContain('/exercises/bodyPart/chest?limit=50&offset=0')
  })

  it('normalizes YouTube video items and filters out malformed entries', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        contents: [
          {
            video: {
              videoId: 'abc123',
              title: 'Perfect Push Up',
              channelName: 'Fitness Channel',
              thumbnails: [{ url: 'https://img.youtube.com/vi/abc123/0.jpg' }],
            },
          },
          { channel: { channelId: 'ch-1' } },
          { video: { videoId: 'no-thumb', title: 'Missing thumb', thumbnails: [] } },
        ],
      }),
    })

    const videos = await fetchExerciseVideos('push up')
    expect(videos).toEqual([
      {
        videoId: 'abc123',
        title: 'Perfect Push Up',
        channelName: 'Fitness Channel',
        thumbnail: 'https://img.youtube.com/vi/abc123/0.jpg',
      },
    ])
  })
})
