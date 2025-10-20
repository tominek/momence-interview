export type ConversionResponse = {
  items: ConversionItem[]
  timestamp?: string
}

export type ConversionItem = {
  country: string
  currency: string
  amount: number
  code: string
  rate: number
}

