import { useMemo, useState, useEffect } from 'react'
import jdk from '../data/jdk.json'
import springCore from '../data/spring-core.json'
import springWeb from '../data/spring-web.json'
import springBoot from '../data/spring-boot.json'
import mybatis from '../data/mybatis.json'
const data = [...jdk, ...springCore, ...springWeb, ...springBoot, ...mybatis] as any[]
import { Link, useLocation, useNavigate } from 'react-router-dom'

type Annotation = typeof data[0]

function iconFor(cat: string) {
  const s = cat.toLowerCase()
  if (s.includes('web')) return '🌐'
  if (s.includes('boot')) return '⚙️'
  if (s.includes('data') || s.includes('jpa') || s.includes('mybatis')) return '🗄️'
  return '🧩'
}
function badgeClass(cat: string) {
  const s = cat.toLowerCase()
  if (s.includes('web')) return 'web'
  if (s.includes('boot')) return 'boot'
  if (s.includes('data') || s.includes('jpa') || s.includes('mybatis')) return 'data'
  return 'core'
}

export default function AnnotationList() {
  const { search } = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(search)
  
  // 从 URL 读取初始状态
  const cat = params.get('cat')
  const stack = params.get('stack')
  const initialQ = params.get('q') || ''
  const initialRet = params.get('ret') || ''
  const initialTgt = params.get('tgt') || ''
  
  const retOptions = useMemo(() => Array.from(new Set(data.map(a => a.retention))), [])
  const tgtOptions = useMemo(() => Array.from(new Set(data.flatMap(a => a.targets))), [])
  
  const [ret, setRet] = useState(initialRet)
  const [tgt, setTgt] = useState(initialTgt)
  const [q, setQ] = useState(initialQ)
  
  // 当筛选条件变化时，更新 URL 参数
  useEffect(() => {
    const newParams = new URLSearchParams()
    if (stack) newParams.set('stack', stack)
    if (cat) newParams.set('cat', cat)
    if (q) newParams.set('q', q)
    if (ret) newParams.set('ret', ret)
    if (tgt) newParams.set('tgt', tgt)
    
    const newSearch = newParams.toString()
    const currentSearch = search.startsWith('?') ? search.slice(1) : search
    
    if (newSearch !== currentSearch) {
      navigate(`/annotations${newSearch ? '?' + newSearch : ''}`, { replace: true })
    }
  }, [q, ret, tgt, stack, cat, navigate, search])
  
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    let res = data
    if (s) {
      res = res.filter(a =>
        a.name.toLowerCase().includes(s) ||
        a.qualifiedName.toLowerCase().includes(s) ||
        a.package.toLowerCase().includes(s)
      )
    }
    if (cat) {
      const c = cat.toLowerCase()
      res = res.filter(a => a.category.toLowerCase().includes(c))
    }
    if (stack) {
      const st = stack.toLowerCase()
      if (st === 'spring') {
        res = res.filter(a => a.package.startsWith('org.springframework.') && !a.package.includes('.boot.'))
      } else if (st === 'spring-boot') {
        res = res.filter(a => a.package.includes('springframework.boot'))
      } else if (st === 'jdk') {
        res = res.filter(a => a.package.startsWith('java.'))
      } else if (st === 'mybatis') {
        res = res.filter(a => a.package.toLowerCase().includes('ibatis'))
      }
    }
    if (ret) {
      res = res.filter(a => a.retention === ret)
    }
    if (tgt) {
      res = res.filter(a => a.targets.includes(tgt))
    }
    return res
  }, [q, cat, stack, ret, tgt])
  
  return (
    <main>
      <input
        aria-label="搜索"
        placeholder="搜索名称、包名或全限定名"
        value={q}
        onChange={e => setQ(e.target.value)}
        className="search"
      />
      <div className="filters">
        <select className="search" value={ret} onChange={e => setRet(e.target.value)} aria-label="Retention 过滤">
          <option value="">Retention: 全部</option>
          {retOptions.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <select className="search" value={tgt} onChange={e => setTgt(e.target.value)} aria-label="Target 过滤">
          <option value="">Target: 全部</option>
          {tgtOptions.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <ul className="grid">{list.map(a => (
          <li key={a.id} className="card">
            <div className="card-head">
              <Link to={`/annotations/${a.id}${search}`}><span className="icon">{iconFor(a.category)}</span>{a.name}</Link>
              <span className={`badge ${badgeClass(a.category)}`}>{a.category}</span>
            </div>
            <div className="muted">{a.package}</div>
            <div className="desc">{a.description}</div>
          </li>
        ))}
      </ul>
    </main>
  )
}
