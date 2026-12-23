import type { CropSeason, MonthWindow } from '@/domain/types'

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** Whether a month (1 to 12) falls in a window, including one that runs past December. */
export const isInWindow = (month: number, { from, to }: MonthWindow) =>
  from <= to ? month >= from && month <= to : month >= from || month <= to

/** A window as spans inside one calendar year, so it can be drawn on twelve columns. */
export const toSpans = ({ from, to }: MonthWindow): MonthWindow[] =>
  from <= to ? [{ from, to }] : [{ from, to: 12 }, { from: 1, to }]

export const sowingIn = (month: number, seasons: CropSeason[]) =>
  seasons.filter((s) => s.sow.some((w) => isInWindow(month, w)))

export const harvestingIn = (month: number, seasons: CropSeason[]) =>
  seasons.filter((s) => s.harvest.some((w) => isInWindow(month, w)))
