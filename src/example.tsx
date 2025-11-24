// This file demonstrates the bug with Biome's useImportExtensions rule
// These are all PACKAGE imports (not relative), but Biome flags them as needing .js extensions

// ❌ Biome incorrectly flags these as "Add a file extension for relative imports"
import { useAsync } from 'react-use'
import { useState } from 'react'

// ✅ This is a RELATIVE import and SHOULD require .js extension
import { localFunction } from './local-file.js'

export function ExampleComponent() {
  const [count, setCount] = useState(0)
  
  const asyncState = useAsync(async () => {
    return fetch('/api/data')
  })

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      {asyncState.loading && <p>Loading...</p>}
    </div>
  )
}
