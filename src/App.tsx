import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AuthPage from './auth'
import TasksPage from './tasks'
import { ProtectedRoute } from './protected'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/tasks" replace />} />
      <Route path="/login" element={<AuthPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/tasks" element={<TasksPage />} />
      </Route>
      <Route path="*" element={<div className="p-6">404</div>} />
    </Routes>
  )
}
