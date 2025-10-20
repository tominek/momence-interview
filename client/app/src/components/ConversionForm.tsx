import { useEffect, useState } from 'react'
import styled from 'styled-components'
import { ConversionResponse } from '../types'
import Spinner from './Spinner'

type ConversionFormProps = {
  data?: ConversionResponse
  loading?: boolean
}

export default function ConversionForm ({ data, loading }: ConversionFormProps) {
  const [czkAmount, setCzkAmount] = useState<string>('')
  const [code, setCode] = useState<string | undefined>(undefined)

  const currencies = data?.items

  useEffect(() => {
    if (!code && currencies && currencies.length > 0) {
      setCode(currencies[0].code)
    }
  }, [code, currencies])

  const selected = currencies?.find((c) => c.code === code)

  const parsedCzk = Number.isFinite(Number(czkAmount)) ? Number(czkAmount) : 0

  const converted = selected && Number.isFinite(parsedCzk) && selected.rate !== 0
    ? (parsedCzk * selected.amount) / selected.rate
    : undefined

  const formatted = converted == null
    ? '—'
    : new Intl.NumberFormat(undefined, {
      maximumFractionDigits: 4,
      minimumFractionDigits: 2,
    }).format(converted)

  const empty = !data || currencies?.length === 0

  return (
    <Card>
      <Header>
        <Title>Convert CZK</Title>
        {loading && !empty
          ? <Spinner size={16}/>
          : <span>{data?.timestamp && <Subtle>Rates as of {data.timestamp}</Subtle>}</span>}
      </Header>

      {loading && empty ? (
        <StatusRow role="status" aria-live="polite" aria-busy="true">
          <Spinner size={16}/>
          <span>Loading rates…</span>
        </StatusRow>
      ) : empty ? (
        <StatusRow role="status" aria-live="polite" aria-busy="false">
          <Muted>No rates available.</Muted>
        </StatusRow>
      ) : (
        <FormRow>
          <Field>
            <Label htmlFor="czk-input">Amount (CZK)</Label>
            <Input
              id="czk-input"
              type="number"
              inputMode="decimal"
              min="0"
              placeholder="e.g. 1000"
              value={czkAmount}
              onChange={(e) => setCzkAmount(e.target.value)}
            />
          </Field>

          <Field>
            <Label htmlFor="currency-select">To currency</Label>
            <Select
              id="currency-select"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            >
              {currencies!.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.currency}
                </option>
              ))}
            </Select>
          </Field>

          <Field>
            <Label>Converted</Label>
            <ResultBox>
              <strong>{formatted}</strong>
              <CodeTag>{selected?.code ?? ''}</CodeTag>
            </ResultBox>
          </Field>
        </FormRow>
      )}
    </Card>
  )
}

const Card = styled.section`
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
    padding: 16px;
`

const Header = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px 16px;
    margin-bottom: 12px;
`

const Title = styled.h2`
    margin: 0;
    font-size: 1.1rem;
    color: #111827;
`

const Subtle = styled.span`
    color: #6b7280;
    font-size: 0.85rem;
`

const Muted = styled.p`
    margin: 8px 0 0;
    color: #6b7280;
`

const StatusRow = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin: 8px 0 0;
    color: #6b7280;
`

const FormRow = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;

    @media (max-width: 720px) {
        grid-template-columns: 1fr;
    }
`

const Field = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`

const Label = styled.label`
    font-size: 0.85rem;
    color: #374151;
`

const Input = styled.input`
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 10px 12px;
    outline: none;
    font-size: 0.95rem;
    color: #111827;
    background: #fff;
    transition: border-color 120ms ease, box-shadow 120ms ease;

    &:focus {
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
    }
`

const Select = styled.select`
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 10px 12px;
    outline: none;
    font-size: 0.95rem;
    color: #111827;
    background: #fff;
    transition: border-color 120ms ease, box-shadow 120ms ease;

    &:focus {
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
    }
`

const ResultBox = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 10px 12px;
    min-height: 42px;
    color: #111827;
    background: #f9fafb;
`

const CodeTag = styled.span`
    font-size: 0.8rem;
    color: #374151;
    background: #eef2ff;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    padding: 2px 6px;
`
