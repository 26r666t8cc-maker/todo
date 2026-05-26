import type { FilterType } from '../types'

interface Props {
  filter: FilterType
  onFilterChange: (f: FilterType) => void
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '미완료' },
  { value: 'completed', label: '완료' },
]

export function FilterBar({ filter, onFilterChange, activeCount, completedCount, onClearCompleted }: Props) {
  return (
    <div className="flex items-center justify-between px-5 py-3 text-sm text-gray-400">
      <span>{activeCount}개 남음</span>

      <div className="flex gap-1">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1 rounded-full border transition-colors ${
              filter === f.value
                ? 'border-indigo-400 text-indigo-600 font-medium'
                : 'border-transparent hover:border-gray-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {completedCount > 0 ? (
        <button
          onClick={onClearCompleted}
          className="hover:text-gray-600 transition-colors"
        >
          완료 항목 삭제
        </button>
      ) : (
        <span className="invisible">완료 항목 삭제</span>
      )}
    </div>
  )
}
