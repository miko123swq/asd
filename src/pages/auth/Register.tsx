import React, { useState } from 'react'
import { useRegisterMutation } from '../../features/auth/auth.api'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../../features/auth/auth.slice'
import { useNavigate } from 'react-router-dom'

const Register: React.FC = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [register, { isLoading }] = useRegisterMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const result: any = await register({ username, email, password, name }).unwrap()
      dispatch(setCredentials({ user: result.user, accessToken: result.accessToken }))
      navigate('/')
    } catch (err) {
      console.error('Register failed', err)
      alert('Ошибка регистрации: ' + (err as any)?.data?.message || 'Неизвестная ошибка')
    }
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl mb-4">Регистрация</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Имя</label>
          <input value={name} onChange={e => setName(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <label className="block">Имя пользователя</label>
          <input value={username} onChange={e => setUsername(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <label className="block">Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <label className="block">Пароль</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border p-2" />
        </div>
        <div>
          <button disabled={isLoading} className="px-4 py-2 bg-green-600 text-white">{isLoading ? 'Регистрация...' : 'Зарегистрироваться'}</button>
        </div>
      </form>
    </div>
  )
}

export default Register
