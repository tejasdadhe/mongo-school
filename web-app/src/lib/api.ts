export type QueryMode = 'find' | 'aggregate'

export type QueryRequest = {
  collection: string
  mode: QueryMode
  query: string
}

export type CreateCollectionRequest = {
  name: string
  schema: string
}

export type GenerateDataRequest = {
  collection: string
  count: number
}

async function postJson<TRequest, TResponse>(
  endpoint: string,
  body: TRequest,
): Promise<TResponse> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  const text = await response.text()
  const payload = text ? JSON.parse(text) : null

  if (!response.ok) {
    const message =
      payload && typeof payload === 'object' && 'message' in payload
        ? String(payload.message)
        : `Request failed with status ${response.status}`

    throw new Error(message)
  }

  return payload as TResponse
}

export function runMongoQuery(request: QueryRequest) {
  return postJson<QueryRequest, unknown>('/api/query/run', request)
}

export function createCollection(request: CreateCollectionRequest) {
  return postJson<CreateCollectionRequest, { collection?: string; message?: string }>(
    '/api/collections',
    request,
  )
}

export function generateMockData(request: GenerateDataRequest) {
  return postJson<GenerateDataRequest, { insertedCount?: number; message?: string }>(
    '/api/collections/generate',
    request,
  )
}
