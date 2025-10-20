import ConversionsTable from '../components/ConversionsTable'
import React from 'react'
import ConversionForm from '../components/ConversionForm'
import { useConversionRates } from '../data/useConversionRates'
import styled from 'styled-components'

export default function ConversionsPage () {
  const { error, data, refetch, isFetching } = useConversionRates()

  const errorMessage =
    error instanceof Error ? error.message : 'Something went wrong. Please try again.'

  return (
    <Page>
      {error && !isFetching && (
        <Alert role="alert">
          {errorMessage}
          <button onClick={() => refetch()} disabled={isFetching} style={{ marginLeft: 8 }}>
            Retry
          </button>
        </Alert>
      )}
      <ConversionForm data={data} loading={isFetching}/>
      <ConversionsTable items={data?.items} loading={isFetching}/>
    </Page>
  )
}

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Alert = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 12px 16px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);

    & > button {
        margin-left: 8px;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        padding: 8px 12px;
        background: #fff;
        color: #111827;
        cursor: pointer;
        transition: border-color 120ms ease, box-shadow 120ms ease, background-color 120ms ease, opacity 120ms ease;
    }

    & > button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    & > button:not(:disabled):hover {
        background: #f9fafb;
    }

    & > button:focus {
        outline: none;
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
    }
`
