import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import AnnotationList from './pages/AnnotationList'
import AnnotationDetail from './pages/AnnotationDetail'

export default function App() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const currentStack = params.get('stack') || 'all'
  
  return (
    <div className="container">
      <header className="site-header">
        <Link to="/" className="brand"><h1>Java 注解学习</h1></Link>
        <nav className="nav">
          <Link to="/annotations" className="btn">注解列表</Link>
        </nav>
      </header>
      <div className="layout">
        <aside className="sidebar">
          <nav>
            <ul className="side-menu">
              <li>
                <Link 
                  to="/annotations" 
                  className={`side-link ${currentStack === 'all' ? 'active' : ''}`}
                >
                  全部
                </Link>
              </li>
              <li>
                <Link 
                  to="/annotations?stack=jdk" 
                  className={`side-link ${currentStack === 'jdk' ? 'active' : ''}`}
                >
                  JDK 原生注解
                </Link>
              </li>
              <li>
                <Link 
                  to="/annotations?stack=mybatis" 
                  className={`side-link ${currentStack === 'mybatis' ? 'active' : ''}`}
                >
                  MyBatis 注解
                </Link>
              </li>
              <li>
                <Link 
                  to="/annotations?stack=spring-boot" 
                  className={`side-link ${currentStack === 'spring-boot' ? 'active' : ''}`}
                >
                  Spring Boot 注解
                </Link>
              </li>
              <li>
                <Link 
                  to="/annotations?stack=spring" 
                  className={`side-link ${currentStack === 'spring' ? 'active' : ''}`}
                >
                  Spring Framework 注解
                </Link>
              </li>
            </ul>
          </nav>
        </aside>
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/annotations" element={<AnnotationList />} />
            <Route path="/annotations/:id" element={<AnnotationDetail />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
