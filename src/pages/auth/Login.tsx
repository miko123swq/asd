import React, { useState } from 'react'
import { useLoginMutation } from '../../features/auth/auth.api'
import { setCredentials } from '../../features/auth/auth.slice'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'

const Login: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [login, { isLoading }] = useLoginMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const result: any = await login({ email, password }).unwrap()
      dispatch(setCredentials({ user: result.user, accessToken: result.accessToken }))
      navigate('/')
    } catch (err) {
      console.error('Login failed', err)
      alert('Ошибка входа: ' + (err as any)?.data?.message || 'Неизвестная ошибка')
    }
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl mb-4">Вход</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Email или имя пользователя</label>
          <input value={email} onChange={e => setEmail(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <label className="block">Пароль</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <button disabled={isLoading} className="px-4 py-2 bg-blue-600 text-white">{isLoading ? 'Вход...' : 'Войти'}</button>
        </div>
      </form>
    </div>
  )
}

export default Login
