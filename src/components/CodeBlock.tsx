import { useEffect, useRef, useState } from 'react'
import Prism from 'prismjs'
import 'prismjs/components/prism-java'
import 'prismjs/themes/prism.css'

export default function CodeBlock({ code }: { code: string }) {
  const ref = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  
  useEffect(() => {
    if (ref.current) {
      Prism.highlightAllUnder(ref.current)
    }
  }, [code])
  
  const handleCopy = async () => {
    try {
      // 优先使用现代 Clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } else {
        // 降级方案：使用传统 document.execCommand
        const textarea = document.createElement('textarea')
        textarea.value = code
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        const success = document.execCommand('copy')
        document.body.removeChild(textarea)
        if (success) {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } else {
          alert('复制失败，请手动复制')
        }
      }
    } catch (err) {
      console.error('复制失败:', err)
      alert('复制失败，请手动复制')
    }
  }
  
  return (
    <div className="code-block">
      <button
        onClick={handleCopy}
        className="copy-btn"
        aria-label="复制代码"
      >
        {copied ? '已复制!' : '复制'}
      </button>
      <pre ref={ref} className="language-java"><code className="language-java">{code}</code></pre>
    </div>
  )
}
