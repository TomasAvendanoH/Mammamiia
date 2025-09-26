import React, { useState } from 'react'

const RegisterPage = () => {
  const [form, setForm] = useState({ email: '', password: '', confirm: '' })
  const [msg, setMsg] = useState(null)

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = e => {
    e.preventDefault()
    const { email, password, confirm } = form
    if (!email || !password || !confirm) return setMsg({ type:'danger', text: 'Todos los campos son obligatorios.' })
    if (password.length < 6) return setMsg({ type:'danger', text: 'La contraseña debe tener al menos 6 caracteres.' })
    if (password !== confirm) return setMsg({ type:'danger', text: 'Las contraseñas no coinciden.' })
    setMsg({ type:'success', text: 'Registro exitoso (simulado).' })
  }

  return (
    <div className="card p-4">
      <h3>Registro</h3>
      {msg && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input name="email" value={form.email} onChange={onChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Contraseña</label>
          <input type="password" name="password" value={form.password} onChange={onChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Confirmar contraseña</label>
          <input type="password" name="confirm" value={form.confirm} onChange={onChange} className="form-control" />
        </div>
        <button className="btn btn-primary" type="submit">Enviar</button>
      </form>
    </div>
  )
}

export default RegisterPage
