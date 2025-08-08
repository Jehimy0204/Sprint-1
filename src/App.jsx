
import React, { useState, useEffect } from 'react';

export default function App() {
  const [route, setRoute] = useState('home');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  useEffect(() => {
    localStorage.setItem('token', token || '');
    localStorage.setItem('user', JSON.stringify(user || null));
  }, [token, user]);

  function logout() {
    setToken('');
    setUser(null);
    setRoute('home');
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between py-4">
        <h1 className="text-2xl font-bold">Historias - Plataforma</h1>
        <nav className="flex gap-3">
          <NavButton onClick={() => setRoute('home')}>Inicio</NavButton>
          <NavButton onClick={() => setRoute('projects')}>Proyectos</NavButton>
          {token ? (
            <>
              <NavButton onClick={() => setRoute('create')}>Crear</NavButton>
              <button onClick={logout} className="px-3 py-1 rounded bg-red-500 text-white">Cerrar sesión</button>
            </>
          ) : (
            <>
              <NavButton onClick={() => setRoute('login')}>Iniciar sesión</NavButton>
              <NavButton onClick={() => setRoute('register')}>Registrarse</NavButton>
            </>
          )}
        </nav>
      </header>

      <main className="max-w-4xl mx-auto mt-6">
        {route === 'home' && <Home />}
        {route === 'login' && (
          <AuthLogin onSuccess={(t,u)=>{ setToken(t); setUser(u); setRoute('projects'); }} />
        )}
        {route === 'register' && (
          <AuthRegister onSuccess={(t,u)=>{ setToken(t); setUser(u); setRoute('projects'); }} />
        )}
        {route === 'projects' && <ProjectsList token={token} />}
        {route === 'create' && <ProjectCreate token={token} />}
      </main>

      <footer className="max-w-4xl mx-auto mt-12 text-center text-sm text-slate-500">
        Diseñado para el taller — Backend/Frontend integrados.
      </footer>
    </div>
  );
}

function NavButton({ children, onClick }) {
  return (
    <button onClick={onClick} className="px-3 py-1 rounded hover:bg-slate-100">{children}</button>
  );
}

function Home() {
  return (
    <section className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold">Bienvenido</h2>
      <p className="mt-2">Esta interfaz es el frontend mínimo para crear, ver y buscar proyectos. Incluye formularios, validaciones y conexión a la API.</p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <Card title="Flow de usuario" className="col-span-1">
          <ol className="list-decimal pl-5">
            <li>Registro / Login</li>
            <li>Crear proyecto con archivos</li>
            <li>Listar y ver detalle</li>
          </ol>
        </Card>
        <Card title="UX Checklist" className="col-span-1">
          <ul className="list-disc pl-5">
            <li>Validación cliente y servidor</li>
            <li>Mensajes de error claros</li>
            <li>Progresos en uploads</li>
          </ul>
        </Card>
      </div>
    </section>
  );
}

function Card({ title, children, className='' }) {
  return (
    <div className={`bg-white p-4 rounded shadow ${className}`}>
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

// Authentication Components (simplified for brevity)
function AuthRegister({ onSuccess }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', passwordConfirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const api = new Api();

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Nombre requerido';
    if (!/^[\\w.-]+@[\\w.-]+\\.[A-Za-z]{2,}$/.test(form.email)) e.email = 'Email inválido';
    if (form.password.length < 8) e.password = 'La contraseña debe tener al menos 8 caracteres';
    if (form.password !== form.passwordConfirm) e.passwordConfirm = 'Las contraseñas no coinciden';
    return e;
  }

  async function submit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;
    setLoading(true);
    try {
      const res = await api.register({ name: form.name, email: form.email, password: form.password });
      if (res.token) {
        onSuccess(res.token, res);
      } else if (res.error) {
        setErrors({ general: res.error });
      }
    } catch (err) {
      setErrors({ general: 'Error en la red' });
    } finally { setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded shadow max-w-md mx-auto">
      <h2 className="text-lg font-semibold">Registro</h2>
      {errors.general && <div className="text-red-600">{errors.general}</div>}
      <label className="block mt-3">Nombre
        <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className={`mt-1 block w-full rounded border ${errors.name? 'border-red-500' : 'border-slate-200'} p-2`} />
        {errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}
      </label>
      <label className="block mt-3">Email
        <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className={`mt-1 block w-full rounded border ${errors.email? 'border-red-500' : 'border-slate-200'} p-2`} />
        {errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
      </label>
      <label className="block mt-3">Contraseña
        <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} className={`mt-1 block w-full rounded border ${errors.password? 'border-red-500' : 'border-slate-200'} p-2`} />
        {errors.password && <div className="text-red-600 text-sm">{errors.password}</div>}
      </label>
      <label className="block mt-3">Confirmar contraseña
        <input type="password" value={form.passwordConfirm} onChange={e=>setForm({...form, passwordConfirm:e.target.value})} className={`mt-1 block w-full rounded border ${errors.passwordConfirm? 'border-red-500' : 'border-slate-200'} p-2`} />
        {errors.passwordConfirm && <div className="text-red-600 text-sm">{errors.passwordConfirm}</div>}
      </label>
      <button type="submit" disabled={loading} className="mt-4 w-full py-2 bg-blue-600 text-white rounded">{loading ? 'Registrando...' : 'Registrarme'}</button>
    </form>
  );
}

function AuthLogin({ onSuccess }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const api = new Api();

  function validate() {
    const e = {};
    if (!form.email) e.email = 'Email requerido';
    if (!form.password) e.password = 'Contraseña requerida';
    return e;
  }

  async function submit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v); if (Object.keys(v).length) return;
    setLoading(true);
    try {
      const res = await api.login({ email: form.email, password: form.password });
      if (res.token) onSuccess(res.token, res.user);
      else setErrors({ general: res.error || 'Credenciales inválidas' });
    } catch (err) {
      setErrors({ general: 'Error en la red' });
    } finally { setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded shadow max-w-md mx-auto">
      <h2 className="text-lg font-semibold">Iniciar sesión</h2>
      {errors.general && <div className="text-red-600">{errors.general}</div>}
      <label className="block mt-3">Email
        <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className={`mt-1 block w-full rounded border ${errors.email? 'border-red-500' : 'border-slate-200'} p-2`} />
        {errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
      </label>
      <label className="block mt-3">Contraseña
        <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} className={`mt-1 block w-full rounded border ${errors.password? 'border-red-500' : 'border-slate-200'} p-2`} />
        {errors.password && <div className="text-red-600 text-sm">{errors.password}</div>}
      </label>
      <button type="submit" disabled={loading} className="mt-4 w-full py-2 bg-green-600 text-white rounded">{loading ? 'Conectando...' : 'Entrar'}</button>
    </form>
  );
}

// Projects list and create (simplified)
function ProjectsList({ token }) {
  const [projects, setProjects] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const api = new Api(token);

  async function fetchProjects() {
    setLoading(true);
    const res = await api.listProjects(q);
    if (res && res.results) setProjects(res.results);
    setLoading(false);
  }

  useEffect(()=>{ fetchProjects(); }, []);

  return (
    <section>
      <div className="flex items-center gap-3">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar título" className="p-2 border rounded w-80" />
        <button onClick={fetchProjects} className="px-3 py-2 bg-slate-700 text-white rounded">Buscar</button>
      </div>

      <div className="mt-6 grid gap-4">
        {loading && <div>Cargando...</div>}
        {!loading && projects.length === 0 && <div className="text-slate-500">No hay proyectos</div>}
        {projects.map(p=> (
          <article key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-slate-600">{p.description}</p>
            <div className="mt-2 text-xs text-slate-400">Creado: {new Date(p.created_at).toLocaleString()}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCreate({ token }) {
  const [form, setForm] = useState({ title: '', description: '', category: '' });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const api = new Api(token);

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = 'Título requerido';
    if (files.some(f=> f.size > 10 * 1024 * 1024)) e.files = 'Un archivo supera 10MB';
    return e;
  }

  async function submit(e) {
    e.preventDefault();
    const v = validate(); setErrors(v); if (Object.keys(v).length) return;
    setLoading(true);
    try {
      const res = await api.createProject(form, files);
      if (res && res.id) {
        alert('Proyecto creado');
        setForm({ title:'', description:'', category:'' }); setFiles([]);
      } else {
        setErrors({ general: res.error || 'Error creando proyecto' });
      }
    } catch (err) {
      setErrors({ general: 'Error en la red' });
    } finally { setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded shadow max-w-2xl">
      <h2 className="text-lg font-semibold">Crear proyecto</h2>
      {errors.general && <div className="text-red-600">{errors.general}</div>}
      <label className="block mt-3">Título
        <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} className={`mt-1 block w-full rounded border ${errors.title? 'border-red-500' : 'border-slate-200'} p-2`} />
        {errors.title && <div className="text-red-600 text-sm">{errors.title}</div>}
      </label>
      <label className="block mt-3">Descripción
        <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} className="mt-1 block w-full rounded border border-slate-200 p-2" rows={4} />
      </label>
      <label className="block mt-3">Categoría
        <input value={form.category} onChange={e=>setForm({...form, category:e.target.value})} className="mt-1 block w-full rounded border border-slate-200 p-2" />
      </label>
      <label className="block mt-3">Archivos (max 5)
        <input type="file" multiple onChange={e=> setFiles(Array.from(e.target.files))} className="mt-1 block" />
        {errors.files && <div className="text-red-600 text-sm">{errors.files}</div>}
      </label>
      <div className="mt-2">{files.map(f=> <div key={f.name} className="text-sm">{f.name} — {(f.size/1024|0)} KB</div>)}</div>
      <button type="submit" disabled={loading} className="mt-4 py-2 px-4 bg-indigo-600 text-white rounded">{loading ? 'Subiendo...' : 'Crear'}</button>
    </form>
  );
}

// Small API client (fetch)
class Api {
  constructor(token) { this.token = token || null; this.base = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'; }

  async request(path, options = {}) {
    const headers = options.headers || {};
    if (this.token) headers['Authorization'] = `Bearer ${this.token}`;
    const res = await fetch(this.base + path, { ...options, headers });
    let body = null;
    try { body = await res.json(); } catch(e) { body = null; }
    if (!res.ok && body && body.error) return { error: body.error };
    return body || { ok: true };
  }

  async register(data) { return this.request('/auth/register', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) }); }
  async login(data) { return this.request('/auth/login', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) }); }

  async listProjects(q='') { const query = q ? `?q=${encodeURIComponent(q)}` : ''; return this.request(`/projects${query}`); }

  async createProject(data, files) {
    const form = new FormData();
    form.append('title', data.title);
    form.append('description', data.description || '');
    form.append('category', data.category || '');
    files.slice(0,5).forEach(f=> form.append('files', f));
    return this.request('/projects', { method: 'POST', body: form });
  }
}
