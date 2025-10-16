import { ConversionItem } from '../types'

type ConversionResponse = {
  items: ConversionItem[]
  timestamp?: string
}

export function parseConversionResponse (data: string): ConversionResponse {
  let timestamp: string | undefined
  const items = data.split('\n').reduce((acc, line, index) => {
    if (index === 0) {
      timestamp = line
      return acc
    }
    if (index === 1 || line.length <= 0) {
      return acc
    }

    const splitLine = line.split('|')
    if (splitLine.length !== 5) {
      console.error('Unexpected currency data: ', line)
      return acc
    }

    const [country, currency, amount, code, rate] = splitLine

    if (splitLine.length) {
      acc.push({country, currency, amount: Number(amount), code, rate: Number(rate) })
    }

    return acc
  }, [] as ConversionItem[])

  return {
    timestamp,
    items,
  }
}
