import React, { useEffect, useState } from 'react'
import { api } from './api'

type Task = { id:number; title:string; description?:string; done:boolean }

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = async () => {
    setLoading(true); setError(null)
    try {
      const { data } = await api.get('/tasks')
      setTasks(data)
    } catch (err:any) {
      setError(err?.response?.data?.message || 'Error al cargar')
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=>{ load() }, [])

  const create = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { data } = await api.post('/tasks', { title, description })
      setTasks([data, ...tasks])
      setTitle(''); setDescription('')
    } catch (err:any) {
      alert(err?.response?.data?.message || 'Error al crear')
    }
  }

  const toggle = async (t: Task) => {
    const { data } = await api.patch(`/tasks/${t.id}`, { done: !t.done })
    setTasks(tasks.map(x => x.id === t.id ? data : x))
  }

  const remove = async (t: Task) => {
    await api.delete(`/tasks/${t.id}`)
    setTasks(tasks.filter(x => x.id !== t.id))
  }

  const logout = () => { localStorage.removeItem('token'); location.href='/login' }

  return (
    <div className="min-h-screen p-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Mis Tareas</h1>
        <button onClick={logout}>Salir</button>
      </div>
      <div className="card mb-6">
        <form onSubmit={create} className="grid gap-2 md:grid-cols-3">
          <input placeholder="Título" value={title} onChange={e=>setTitle(e.target.value)} required/>
          <input placeholder="Descripción (opcional)" value={description} onChange={e=>setDescription(e.target.value)} />
          <button className="bg-black text-white">Crear</button>
        </form>
      </div>

      {loading && <p>Cargando...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && tasks.length === 0 && <p className="italic">No hay tareas todavía.</p>}

      <div className="space-y-2">
        {tasks.map(t => (
          <div key={t.id} className="card flex items-center justify-between">
            <div>
              <p className={`font-medium ${t.done?'line-through text-gray-500':''}`}>{t.title}</p>
              {t.description && <p className="text-sm text-gray-600">{t.description}</p>}
            </div>
            <div className="flex gap-2">
              <button onClick={()=>toggle(t)}>{t.done?'Desmarcar':'Completar'}</button>
              <button className="border-red-600 text-red-600" onClick={()=>remove(t)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
