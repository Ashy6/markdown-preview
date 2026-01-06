import React, { useState, useCallback, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { FileText, Upload, FileIcon, Expand, Shrink, Maximize2, Minimize2 } from 'lucide-react';

interface MarkdownReaderProps {
  className?: string;
}

const MarkdownReader: React.FC<MarkdownReaderProps> = ({ className = '' }) => {
  const [markdownContent, setMarkdownContent] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [wide, setWide] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const toggleWide = useCallback(() => {
    setWide((v) => !v);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await previewRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  const handleFileUpload = useCallback((file: File) => {
    if (file.type === 'text/markdown' || file.name.endsWith('.md')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setMarkdownContent(content);
        setFileName(file.name);
      };
      reader.readAsText(file);
    } else {
      alert('请上传 Markdown 文件 (.md)');
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const sampleMarkdown = `# 欢迎使用 Markdown 阅读器

这是一个简单易用的 Markdown 文档阅读器。

## 功能特性

- 📁 支持文件上传
- 🎯 拖拽上传
- 🎨 代码高亮
- 📱 响应式设计

## 使用方法

1. 点击上传按钮选择 Markdown 文件
2. 或者直接将文件拖拽到虚线区域
3. 文件内容将自动渲染显示

## 代码示例

\`\`\`javascript
function hello() {
  console.log("Hello, Markdown!");
}
\`\`\`

## 列表示例

- 项目一
- 项目二
- 项目三

## 表格示例

| 功能 | 状态 |
|------|------|
| 文件上传 | ✅ |
| 拖拽上传 | ✅ |
| 代码高亮 | ✅ |

## 引用示例

> 这是一个引用示例
> 可以包含多行内容

**现在就开始使用吧！** 🚀`;

  return (
    <div ref={containerRef} className={`min-h-screen bg-gradient-to-b from-slate-50 to-white ${className}`}>
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-800">Markdown 文档阅读器</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleWide}
              className="inline-flex items-center rounded-md border bg-white px-3 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
              aria-label="切换宽屏模式"
            >
              {wide ? <Shrink className="w-4 h-4 mr-2" /> : <Expand className="w-4 h-4 mr-2" />}
              {wide ? '窄屏' : '宽屏'}
            </button>
            
          </div>
        </div>
      </header>

      {wide && (
        <div className="fixed inset-0 z-50 bg-white">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="text-sm text-slate-700">宽屏模式</div>
            <button
              onClick={toggleWide}
              className="inline-flex items-center rounded-md border bg-white px-3 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <Shrink className="w-4 h-4 mr-2" />退出宽屏
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6 p-4 h-[calc(100vh-56px)]">
            <div className="bg-white rounded-xl shadow-sm border flex flex-col">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-slate-800">Markdown 内容</h2>
              </div>
              <div className="p-4 flex-1 overflow-hidden">
                <textarea
                  value={markdownContent || sampleMarkdown}
                  onChange={(e) => setMarkdownContent(e.target.value)}
                  placeholder="在这里输入或粘贴 Markdown 内容..."
                  className="w-full h-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm bg-slate-50"
                />
              </div>
            </div>
            <div ref={previewRef} className="bg-white rounded-xl shadow-sm border flex flex-col">
              <div className="p-4 border-b flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-800">渲染结果</h2>
                <button
                  onClick={toggleFullscreen}
                  className="inline-flex items-center rounded-md border bg-white px-3 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4 mr-2" /> : <Maximize2 className="w-4 h-4 mr-2" />}
                  {isFullscreen ? '退出全屏' : '全屏'}
                </button>
              </div>
              <div className="p-4 flex-1 overflow-y-auto">
                <div className="prose prose-slate max-w-none">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeHighlight]}
                    components={{
                      code(props: any) {
                        const { inline, className, children } = props;
                        const match = /language-(\w+)/.exec(className || '');
                        const codeStr = Array.isArray(children) ? children.join('') : String(children);
                        return !inline && match ? (
                          <SyntaxHighlighter style={tomorrow} language={match[1]} PreTag="div" {...props}>
                            {codeStr.replace(/\n$/, '')}
                          </SyntaxHighlighter>
                        ) : (
                          <code className={className} {...props}>
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {markdownContent || sampleMarkdown}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className={`${wide ? 'max-w-none' : 'max-w-7xl'} mx-auto`}> 
          {/* 引导卡片 */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-800">快速开始</h2>
              <p className="mt-2 text-sm text-slate-600">上传或编辑 Markdown，右侧实时预览渲染效果。</p>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-800">支持特性</h2>
              <p className="mt-2 text-sm text-slate-600">拖拽上传 · GFM 语法 · 代码高亮 · 响应式布局</p>
            </div>
          </div>

          {/* 上传区域 */}
          <div className="mb-8">
            <div
              className={`rounded-xl border-2 border-dashed p-8 text-center transition-colors bg-white shadow-sm ${
                isDragOver
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <div className="flex flex-col items-center space-y-4">
                <Upload className="w-12 h-12 text-blue-500" />
                <div>
                  <p className="text-lg font-medium text-slate-800 mb-2">
                    拖拽 Markdown 文件到此处
                  </p>
                  <p className="text-slate-500 mb-4">或者</p>
                  <label className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors shadow">
                    <FileIcon className="w-5 h-5 mr-2" />
                    选择文件
                    <input
                      type="file"
                      accept=".md,.markdown"
                      onChange={handleFileInput}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* 文件信息 */}
          {fileName && (
            <div className="mb-6 p-4 bg-white rounded-lg shadow-sm border">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-blue-600 mr-2" />
                <span className="font-medium text-gray-800">当前文件:</span>
                <span className="ml-2 text-gray-600">{fileName}</span>
              </div>
            </div>
          )}

          {/* 内容展示区域 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Markdown 输入 */}
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-slate-800">Markdown 内容</h2>
              </div>
              <div className="p-4">
                <textarea
                  value={markdownContent || sampleMarkdown}
                  onChange={(e) => setMarkdownContent(e.target.value)}
                  placeholder="在这里输入或粘贴 Markdown 内容..."
                  className="w-full h-96 p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm bg-slate-50"
                />
              </div>
            </div>

            {/* 渲染结果 */}
            <div ref={previewRef} className="bg-white rounded-xl shadow-sm border">
              <div className="p-4 border-b flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-800">渲染结果</h2>
                <button
                  onClick={toggleFullscreen}
                  className="inline-flex items-center rounded-md border bg-white px-3 py-2 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4 mr-2" /> : <Maximize2 className="w-4 h-4 mr-2" />}
                  {isFullscreen ? '退出全屏' : '全屏'}
                </button>
              </div>
              <div className="p-4 h-96 overflow-y-auto">
                <div className="prose prose-slate max-w-none">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeHighlight]}
                    components={{
                      code(props: any) {
                        const { inline, className, children } = props;
                        const match = /language-(\w+)/.exec(className || '');
                        const codeStr = Array.isArray(children)
                          ? children.join('')
                          : String(children);
                        return !inline && match ? (
                          <SyntaxHighlighter
                            style={tomorrow}
                            language={match[1]}
                            PreTag="div"
                            {...props}
                          >
                            {codeStr.replace(/\n$/, '')}
                          </SyntaxHighlighter>
                        ) : (
                          <code className={className} {...props}>
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {markdownContent || sampleMarkdown}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarkdownReader;