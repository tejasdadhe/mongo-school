import { useState } from 'react'
import { CollectionEditor } from './components/CollectionEditor'
import { OutputWindow } from './components/OutputWindow'
import { QueryModule } from './components/QueryModule'
import {
  createCollection,
  generateMockData,
  runMongoQuery,
  type CreateCollectionRequest,
  type GenerateDataRequest,
  type QueryRequest,
} from './lib/api'
import { sampleOutput } from './lib/samples'
import './App.css'

function App() {
  const [output, setOutput] = useState<unknown>(sampleOutput)
  const [error, setError] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [collectionStatus, setCollectionStatus] = useState('')

  async function handleRunQuery(request: QueryRequest) {
    setIsRunning(true)
    setError('')

    try {
      const result = await runMongoQuery(request)
      setOutput(result)
    } catch (currentError) {
      setError(currentError instanceof Error ? currentError.message : 'Query failed')
    } finally {
      setIsRunning(false)
    }
  }

  async function handleCreateCollection(request: CreateCollectionRequest) {
    setCollectionStatus('Creating collection...')

    try {
      const result = await createCollection(request)
      setCollectionStatus(result.message ?? `Created ${request.name}`)
    } catch (currentError) {
      setCollectionStatus(
        currentError instanceof Error ? currentError.message : 'Collection creation failed',
      )
    }
  }

  async function handleGenerateData(request: GenerateDataRequest) {
    setCollectionStatus('Generating mock data...')

    try {
      const result = await generateMockData(request)
      const inserted = result.insertedCount ?? request.count
      setCollectionStatus(`Inserted ${inserted} mock documents into ${request.collection}`)
    } catch (currentError) {
      setCollectionStatus(
        currentError instanceof Error ? currentError.message : 'Mock data generation failed',
      )
    }
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Mongo School</p>
          <h1>MongoDB query practice</h1>
        </div>
        <p className="header-note">Build collections, run queries, inspect JSON.</p>
      </header>

      <div className="workspace">
        <QueryModule isRunning={isRunning} onRun={handleRunQuery} />
        <OutputWindow error={error} isRunning={isRunning} output={output} />
        <CollectionEditor
          onCreateCollection={handleCreateCollection}
          onGenerateData={handleGenerateData}
          status={collectionStatus}
        />
      </div>
    </main>
  )
}

export default App
