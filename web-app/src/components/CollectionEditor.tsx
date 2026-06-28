import { useState, type FormEvent } from 'react'
import { sampleSchema } from '../lib/samples'

type CollectionEditorProps = {
  onCreateCollection: (request: { name: string; schema: string }) => Promise<void>
  onGenerateData: (request: { collection: string; count: number }) => Promise<void>
  status: string
}

export function CollectionEditor({
  onCreateCollection,
  onGenerateData,
  status,
}: CollectionEditorProps) {
  const [name, setName] = useState('students')
  const [schema, setSchema] = useState(sampleSchema)
  const [count, setCount] = useState(25)

  async function handleCreate(event: FormEvent) {
    event.preventDefault()
    await onCreateCollection({ name, schema })
  }

  async function handleGenerate() {
    await onGenerateData({ collection: name, count })
  }

  return (
    <section className="panel collection-panel" aria-labelledby="collection-title">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Collections</p>
          <h2 id="collection-title">Structure and data</h2>
        </div>
      </div>

      <form className="stack" onSubmit={handleCreate}>
        <label className="field">
          <span>Name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="students"
          />
        </label>

        <label className="field code-field">
          <span>Collection structure</span>
          <textarea
            value={schema}
            onChange={(event) => setSchema(event.target.value)}
            spellCheck={false}
          />
        </label>

        <div className="inline-fields">
          <label className="field">
            <span>Rows</span>
            <input
              min="1"
              max="500"
              type="number"
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
            />
          </label>
          <button className="secondary-action" type="button" onClick={handleGenerate}>
            Generate data
          </button>
        </div>

        <button className="primary-action" type="submit">
          Create collection
        </button>
      </form>

      {status ? <p className="status-note">{status}</p> : null}
    </section>
  )
}
