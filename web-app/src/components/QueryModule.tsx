import { useState, type FormEvent } from 'react'
import { collectionOptions, samplePipeline, sampleQuery } from '../lib/samples'
import type { QueryMode } from '../lib/api'

type QueryModuleProps = {
  isRunning: boolean
  onRun: (request: {
    collection: string
    mode: QueryMode
    query: string
  }) => Promise<void>
}

export function QueryModule({ isRunning, onRun }: QueryModuleProps) {
  const [collection, setCollection] = useState(collectionOptions[0])
  const [mode, setMode] = useState<QueryMode>('find')
  const [query, setQuery] = useState(sampleQuery)
  const [formatError, setFormatError] = useState('')

  function handleModeChange(nextMode: QueryMode) {
    setMode(nextMode)
    setQuery(nextMode === 'find' ? sampleQuery : samplePipeline)
    setFormatError('')
  }

  function handleFormatQuery() {
    try {
      const parsedQuery = JSON.parse(query)
      setQuery(JSON.stringify(parsedQuery, null, 2))
      setFormatError('')
    } catch {
      setFormatError('Invalid JSON. Fix the syntax and try again.')
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setFormatError('')
    await onRun({ collection, mode, query })
  }

  return (
    <section className="panel query-panel" aria-labelledby="query-title">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Query Module</p>
          <h2 id="query-title">Write and run</h2>
        </div>
        <div className="segmented" aria-label="Query type">
          <button
            className={mode === 'find' ? 'active' : ''}
            type="button"
            onClick={() => handleModeChange('find')}
          >
            Find
          </button>
          <button
            className={mode === 'aggregate' ? 'active' : ''}
            type="button"
            onClick={() => handleModeChange('aggregate')}
          >
            Aggregate
          </button>
        </div>
      </div>

      <form className="stack" onSubmit={handleSubmit}>
        <label className="field">
          <span>Collection</span>
          <select
            value={collection}
            onChange={(event) => setCollection(event.target.value)}
          >
            {collectionOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <div className="field code-field">
          <span className="field-toolbar">
            <label htmlFor="query-json-input">
              {mode === 'find' ? 'Filter JSON' : 'Pipeline JSON'}
            </label>
            <button className="text-action" type="button" onClick={handleFormatQuery}>
              Format
            </button>
          </span>
          <textarea
            id="query-json-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            spellCheck={false}
          />
        </div>
        {formatError ? <p className="inline-error">{formatError}</p> : null}

        <button className="primary-action" type="submit" disabled={isRunning}>
          {isRunning ? 'Running...' : 'Run query'}
        </button>
      </form>
    </section>
  )
}
