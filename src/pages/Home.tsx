import { Link } from 'react-router-dom'
import jdk from '../data/jdk.json'
import springCore from '../data/spring-core.json'
import springWeb from '../data/spring-web.json'
import springBoot from '../data/spring-boot.json'
import mybatis from '../data/mybatis.json'
const data = [...jdk, ...springCore, ...springWeb, ...springBoot, ...mybatis] as any[]

export default function Home() {
  return (
    <main>
      <p>学习 Spring/Spring Boot 常用注解的用途与示例。</p>
      <Link to="/annotations">开始浏览注解</Link>
      <section style={{marginTop:'16px'}}>
        <h2>热门注解</h2>
        <ul className="grid">
          {['restcontroller','springbootapplication','configurationproperties','entity','mapper'].map(id => {
            const a = data.find(x => x.id === id)
            if (!a) return null
            return (
              <li key={a.id} className="card">
                <div className="card-head">
                  <Link to={`/annotations/${a.id}`}>{a.name}</Link>
                  <span className={`badge ${a.category.toLowerCase().includes('web') ? 'web' : a.category.toLowerCase().includes('boot') ? 'boot' : (a.category.toLowerCase().includes('data') || a.category.toLowerCase().includes('jpa')) ? 'data' : 'core'}`}>{a.category}</span>
                </div>
                <div className="muted">{a.package}</div>
                <div className="desc">{a.description}</div>
              </li>
            )
          })}
        </ul>
      </section>
      <section style={{marginTop:'16px'}}>
        <h2>分类导航</h2>
        <div className="nav">
          <Link to="/annotations?stack=jdk"><span className="badge core">JDK 原生注解</span></Link>
          <Link to="/annotations?stack=mybatis"><span className="badge data">MyBatis 注解</span></Link>
          <Link to="/annotations?stack=spring-boot"><span className="badge boot">Spring Boot 注解</span></Link>
          <Link to="/annotations?stack=spring"><span className="badge core">Spring Framework 注解</span></Link>
        </div>
      </section>
    </main>
  )
}
