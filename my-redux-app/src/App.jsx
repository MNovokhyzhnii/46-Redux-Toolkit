import React from 'react'
import ExampleComponent from './components/ExampleComponent.jsx'

export default function App() {
  return (
    <div className="container">
      <h1>Redux Toolkit + Vite — Домашнє завдання</h1>
      <p className="status">
        Цей проєкт показує інтеграцію <code>@reduxjs/toolkit</code> та <code>react-redux</code>,
        асинхронні дії через <code>createAsyncThunk</code> з обробкою <em>pending / fulfilled / rejected</em>,
        та просту синхронну логіку (лічильник).
      </p>
      <ExampleComponent />
      <p><small className="mono">src/redux/asyncActions/fetchData.js, src/redux/slices/exampleSlice.js</small></p>
    </div>
  )
}
