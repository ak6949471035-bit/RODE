import { z } from 'zod';
import { insertPlayHistorySchema, playHistory } from './schema';

export const errorSchemas = {
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  stations: {
    nowPlaying: {
      method: 'GET' as const,
      path: '/api/stations/now-playing' as const,
      responses: {
        200: z.array(z.object({
          id: z.string(),
          name: z.string(),
          artist: z.string(),
          title: z.string(),
          raw: z.string(),
          gap: z.string(),
          serverTime: z.string(),
          streamUrl: z.string(),
          color: z.string(),
          lightColor: z.string(),
        })),
      },
    },
  },
  stats: {
    overall: {
      method: 'GET' as const,
      path: '/api/stats/overall' as const,
      responses: {
        200: z.object({
          totalToday: z.number(),
          totalYesterday: z.number(),
          totalWeek: z.number(),
          changeVsYesterday: z.number(),
          goodExp: z.number(),
          fairExp: z.number(),
          badExp: z.number(),
          score: z.number(),
          diesiToday: z.number(),
          melodiaToday: z.number(),
          greekToday: z.number(),
          foreignToday: z.number(),
          uniqueArtists: z.number(),
          uniqueSongs: z.number(),
          diesiUniqueArtists: z.number(),
          diesiUniqueSongs: z.number(),
          melodiaUniqueArtists: z.number(),
          melodiaUniqueSongs: z.number(),
        }),
      },
    },
    timeline: {
      method: 'GET' as const,
      path: '/api/stats/timeline' as const,
      input: z.object({
        days: z.coerce.number().optional().default(7),
      }).optional(),
      responses: {
        200: z.array(z.object({
          date: z.string(),
          good: z.number(),
          fair: z.number(),
          poor: z.number(),
          total: z.number(),
        })),
      },
    },
    rotation: {
      method: 'GET' as const,
      path: '/api/stats/rotation' as const,
      input: z.object({
        daysAgo: z.coerce.number().optional().default(0),
        limit: z.coerce.number().optional().default(20),
      }).optional(),
      responses: {
        200: z.object({
          dayLabel: z.string(),
          items: z.array(z.object({
            song: z.string(),
            total: z.number(),
            diesi: z.number(),
            melodia: z.number(),
            avgSeparationMin: z.number(),
            weeklyPlays: z.number(),
          })),
        }),
      },
    },
  },
  history: {
    list: {
      method: 'GET' as const,
      path: '/api/history' as const,
      input: z.object({
        limit: z.coerce.number().optional().default(50),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof playHistory.$inferSelect>()),
      },
    },
    daily: {
      method: 'GET' as const,
      path: '/api/history/daily' as const,
      input: z.object({
        stationId: z.string(),
        days: z.coerce.number().optional().default(30),
      }),
      responses: {
        200: z.array(z.object({
          date: z.string(),
          label: z.string(),
          plays: z.array(z.custom<typeof playHistory.$inferSelect>()),
        })),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}