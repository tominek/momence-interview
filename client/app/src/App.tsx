import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ConversionsPage from './pages/ConversionsPage'
import styled from 'styled-components'

const queryClient = new QueryClient()

function App () {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <Content>
          <ConversionsPage/>
        </Content>
      </QueryClientProvider>
    </div>
  )
}

export default App

const Content = styled.div`
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: 24px;
`
