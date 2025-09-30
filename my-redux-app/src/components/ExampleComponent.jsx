import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../redux/asyncActions/fetchData.js'
import { increment, decrement, reset } from '../redux/slices/exampleSlice.js'

export default function ExampleComponent() {
  const dispatch = useDispatch()
  const { items, status, error, counter } = useSelector(s => s.example)

  return (
    <div className="card">
      <h2>Демо асинхронної дії (createAsyncThunk)</h2>
      <div className="row">
        <button className="primary" onClick={() => dispatch(fetchPosts())} disabled={status==='loading'}>
          {status === 'loading' ? 'Завантаження…' : 'Завантажити пости'}
        </button>
        <span className="status">
          {status === 'idle' && <span className="badge">idle</span>}
          {status === 'loading' && <span className="badge">loading</span>}
          {status === 'succeeded' && <span className="badge">succeeded</span>}
          {status === 'failed' && <span className="badge">failed</span>}
        </span>
      </div>

      {error && <p style={{color:'#ff8c8c'}}>Помилка: {error}</p>}

      <ul>
        {items.map(p => <li key={p.id}>{p.title}</li>)}
      </ul>

      <div className="card">
        <h3>Лічильник (sync reducers)</h3>
        <div className="row">
          <button onClick={() => dispatch(decrement())}>-</button>
          <strong style={{minWidth: 40, textAlign:'center'}}>{counter}</strong>
          <button onClick={() => dispatch(increment())}>+</button>
          <button onClick={() => dispatch(reset())}>Скинути</button>
        </div>
      </div>
    </div>
  )
}
