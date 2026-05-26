import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoItem } from './components/TodoItem'
import { FilterBar } from './components/FilterBar'

function App() {
  const {
    todos,
    filteredTodos,
    filter,
    setFilter,
    activeCount,
    completedCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
  } = useTodos()

  const allCompleted = todos.length > 0 && todos.every(t => t.completed)

  return (
    <div className="min-h-screen flex flex-col items-center pt-20 px-4">
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-thin tracking-widest text-white/90 mb-2">TODO</h1>
      </header>

      <main className="w-full max-w-lg">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          <TodoInput
            onAdd={addTodo}
            allCompleted={allCompleted}
            hasItems={todos.length > 0}
            onToggleAll={toggleAll}
          />

          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-gray-100">
              {filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
          ) : (
            <div className="py-16 text-center text-gray-300 text-sm">
              {filter === 'completed'
                ? '완료된 항목이 없습니다'
                : filter === 'active'
                ? '미완료 항목이 없습니다'
                : '할 일을 추가해 보세요'}
            </div>
          )}

          {todos.length > 0 && (
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          )}
        </div>

        <p className="mt-6 text-center text-white/40 text-xs">
          더블클릭으로 편집 · Enter로 추가
        </p>
      </main>
    </div>
  )
}

export default App
