import { describe, expect, it } from 'vitest'
import en from './en.json'
import zh from './zh.json'

type Json = string | number | boolean | null | Json[] | { [key: string]: Json }

/** Flattens to `a.b.0.c` paths so array lengths are compared too. */
function paths(value: Json, prefix = ''): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => paths(item as Json, `${prefix}${i}.`))
  }
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => paths(item, `${prefix}${key}.`))
  }
  return [prefix.slice(0, -1)]
}

describe('locale parity', () => {
  const enPaths = paths(en as Json)
  const zhPaths = paths(zh as Json)

  it('has the same keys in both directions, including array lengths', () => {
    expect(zhPaths.filter((p) => !enPaths.includes(p))).toEqual([])
    expect(enPaths.filter((p) => !zhPaths.includes(p))).toEqual([])
  })

  it('leaves no Chinese string untranslated where the English differs', () => {
    // Catches copy that was added to en.json and pasted into zh.json verbatim.
    const shared = ['meta.ogTitle', 'meta.title']
    const flat = (obj: Json, prefix = ''): Record<string, string> => {
      const out: Record<string, string> = {}
      if (obj !== null && typeof obj === 'object' && !Array.isArray(obj)) {
        for (const [k, v] of Object.entries(obj)) {
          if (typeof v === 'string') out[`${prefix}${k}`] = v
          else Object.assign(out, flat(v, `${prefix}${k}.`))
        }
      }
      return out
    }
    const enFlat = flat(en as Json)
    const zhFlat = flat(zh as Json)
    const suspect = Object.keys(zhFlat).filter(
      (k) =>
        !shared.includes(k) &&
        zhFlat[k] === enFlat[k] &&
        // Only flag strings that contain Latin words; brand names, phone
        // numbers and the [PLACEHOLDER] convention are shared on purpose.
        /[a-z]{4,}/i.test(zhFlat[k]) &&
        !/^\[[A-Z]/.test(zhFlat[k]) &&
        !zhFlat[k].startsWith('Kathrose'),
    )
    expect(suspect).toEqual([])
  })

  it('uses Simplified Chinese only', () => {
    // 回覆 for 回复 shipped once; these are the Traditional forms of words the
    // copy actually uses.
    const traditional = ['回覆', '資料', '發送', '諮詢', '學生', '請', '確認', '聯繫', '價格']
    const zhText = JSON.stringify(zh)
    expect(traditional.filter((word) => zhText.includes(word))).toEqual([])
  })
})
