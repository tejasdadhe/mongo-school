import { JsonTree } from './JsonTree'

type OutputWindowProps = {
  error: string
  isRunning: boolean
  output: unknown
}

export function OutputWindow({ error, isRunning, output }: OutputWindowProps) {
  return (
    <section className="panel output-panel" aria-labelledby="output-title">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Output Window</p>
          <h2 id="output-title">Results</h2>
        </div>
        <span className={error ? 'status error' : 'status'}>
          {isRunning ? 'Running' : error ? 'Error' : 'Ready'}
        </span>
      </div>

      <div className="output-body">
        {error ? <p className="error-message">{error}</p> : null}
        {!error && isRunning ? <p className="muted">Waiting for backend response...</p> : null}
        {!error && !isRunning ? <JsonTree data={output} /> : null}
      </div>
    </section>
  )
}
