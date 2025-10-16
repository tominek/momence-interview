import React from 'react'
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ConversionsSection from './components/ConversionsSection'

const queryClient = new QueryClient()

function App () {
  return (
    <div className="App">
      <header className="App-header">
        <QueryClientProvider client={queryClient}>
          <ConversionsSection/>
        </QueryClientProvider>
      </header>
    </div>
  )
}

export default App
