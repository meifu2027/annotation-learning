import { useParams, Link, useLocation } from 'react-router-dom'
import jdk from '../data/jdk.json'
import springCore from '../data/spring-core.json'
import springWeb from '../data/spring-web.json'
import springBoot from '../data/spring-boot.json'
import mybatis from '../data/mybatis.json'
const data = [...jdk, ...springCore, ...springWeb, ...springBoot, ...mybatis] as any[]
import CodeBlock from '../components/CodeBlock'

export default function AnnotationDetail() {
  const { id } = useParams()
  const { search } = useLocation()
  const ann = data.find(a => a.id === id)
  
  if (!ann) {
    return <main><p>未找到该注解。</p><Link to={`/annotations${search}`} className="btn">返回列表</Link></main>
  }
  return (
    <main>
      <h2>{ann.name}</h2>
      <div className="section">
        <div><span className="info-key">包：</span><span className="info-value">{ann.package}</span></div>
        <div><span className="info-key">全限定名：</span><span className="info-value">{ann.qualifiedName}</span></div>
        <div><span className="info-key">类别：</span><span className="info-value">{ann.category}</span></div>
        <div><span className="info-key">Retention：</span><span className="info-value">{ann.retention}</span></div>
        <div><span className="info-key">Targets：</span><span className="info-value">{ann.targets.join(', ')}</span></div>
        <div><span className="info-key">Documented：</span><span className="info-value">{ann.documented ? '是' : '否'}</span></div>
        <div><span className="info-key">Inherited：</span><span className="info-value">{ann.inherited ? '是' : '否'}</span></div>
        {ann.docUrl && <div><span className="info-key">文档：</span><a href={ann.docUrl} target="_blank" rel="noreferrer">{ann.docUrl}</a></div>}
      </div>
      <p>{ann.description}</p>
      {ann.properties?.length ? (
        <>
          <h3>注解属性</h3>
          <div className="properties-list">
            {ann.properties.map(p => (
              <div key={p.name} className="property-item">
                <div className="property-header">
                  <span className="property-name">{p.name}</span>
                  <span className="property-type">{p.type}</span>
                </div>
                <div className="property-desc">
                  {p.description}
                  {p.default && <span className="property-default">（默认值：{p.default}）</span>}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <h3>注解属性</h3>
          <p className="no-properties">此注解没有可配置属性</p>
        </>
      )}
      <h3>示例（Java）</h3>
      {ann.examples.map((ex, i) => (
        <div key={i} className="example">
          <CodeBlock code={ex.code} />
          {ex.explanation && <p style={{fontSize:'12px', color:'#555'}}>{ex.explanation}</p>}
        </div>
      ))}
      <div className="actions">
        <Link to={`/annotations${search}`} className="btn">返回列表</Link>
      </div>
    </main>
  )
}
