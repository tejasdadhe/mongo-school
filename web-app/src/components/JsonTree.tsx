import { useState } from 'react'

type JsonTreeProps = {
  data: unknown
}

type JsonNodeProps = {
  data: unknown
  label?: string
  depth?: number
}

function isExpandable(value: unknown) {
  return typeof value === 'object' && value !== null
}

function getPreview(value: unknown) {
  if (Array.isArray(value)) {
    return `Array(${value.length})`
  }

  if (isExpandable(value)) {
    return `{ ${Object.keys(value).length} fields }`
  }

  return JSON.stringify(value)
}

function JsonNode({ data, label, depth = 0 }: JsonNodeProps) {
  const [isOpen, setIsOpen] = useState(depth < 2)
  const expandable = isExpandable(data)
  const entries = Array.isArray(data)
    ? data.map((value, index) => [String(index), value] as const)
    : expandable
      ? Object.entries(data)
      : []

  if (!expandable) {
    return (
      <div className="json-row" style={{ paddingLeft: depth * 14 }}>
        {label ? <span className="json-key">{label}: </span> : null}
        <span className="json-value">{getPreview(data)}</span>
      </div>
    )
  }

  return (
    <div>
      <button
        className="json-row json-toggle"
        style={{ paddingLeft: depth * 14 }}
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
      >
        <span className="json-caret">{isOpen ? 'v' : '>'}</span>
        {label ? <span className="json-key">{label}: </span> : null}
        <span className="json-preview">{getPreview(data)}</span>
      </button>

      {isOpen
        ? entries.map(([key, value]) => (
            <JsonNode data={value} depth={depth + 1} key={key} label={key} />
          ))
        : null}
    </div>
  )
}

export function JsonTree({ data }: JsonTreeProps) {
  return (
    <div className="json-tree">
      <JsonNode data={data} />
    </div>
  )
}
