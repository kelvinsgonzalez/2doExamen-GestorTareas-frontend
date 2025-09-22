import React, { useState } from 'react'
import { api } from './api'
import { Link, useNavigate } from 'react-router-dom'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const nav = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError(null)
    try {
      if (isLogin) {
        const { data } = await api.post('/auth/login', { email, password })
        localStorage.setItem('token', data.access_token)
        nav('/tasks')
      } else {
        await api.post('/auth/register', { name, email, password })
        setIsLogin(true)
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">{isLogin ? 'Iniciar sesión' : 'Crear cuenta'}</h1>
        <form onSubmit={submit} className="space-y-3">
          {!isLogin && (
            <input placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} required/>
          )}
          <input type="email" placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} required/>
          <input type="password" placeholder="Contraseña (6+)" value={password} onChange={e=>setPassword(e.target.value)} required/>
          <button disabled={loading} className="bg-black text-white">{loading?'Cargando...': (isLogin ? 'Entrar' : 'Registrarme')}</button>
        </form>
        {error && <p className="text-red-600 mt-2">{String(error)}</p>}
        <div className="mt-4 text-sm">
          {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
          {' '}
          <button className="underline" onClick={()=>setIsLogin(!isLogin)}>
            {isLogin ? 'Regístrate' : 'Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  )
}
