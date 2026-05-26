import { useState, useRef, useEffect } from 'react'

interface Props {
  onAdd: (text: string) => void
  allCompleted: boolean
  hasItems: boolean
  onToggleAll: () => void
}

export function TodoInput({ onAdd, allCompleted, hasItems, onToggleAll }: Props) {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      onAdd(value)
      setValue('')
    }
  }

  return (
    <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
      {hasItems && (
        <button
          onClick={onToggleAll}
          className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border-2 transition-colors ${
            allCompleted
              ? 'border-indigo-500 bg-indigo-500 text-white'
              : 'border-gray-300 text-gray-300 hover:border-gray-400'
          }`}
          title="Toggle all"
          aria-label="Toggle all todos"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>
      )}
      <input
        ref={inputRef}
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="할 일을 입력하세요..."
        className="flex-1 text-gray-700 text-lg placeholder-gray-300 outline-none bg-transparent"
      />
      {value.trim() && (
        <button
          onClick={() => { onAdd(value); setValue('') }}
          className="flex-shrink-0 px-3 py-1 bg-indigo-500 text-white text-sm rounded-full hover:bg-indigo-600 transition-colors"
        >
          추가
        </button>
      )}
    </div>
  )
}
