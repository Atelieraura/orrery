import Editor from '@monaco-editor/react'
import { useState } from 'react'

export default function CodeView({ value }: { value: string }) {
  const [height, setHeight] = useState(420)
  return (
    <div className="editor" dir="ltr">
      <Editor
        height={height}
        language="markdown"
        theme="vs-dark"
        value={value}
        onMount={editor => {
          const fit = () => setHeight(editor.getContentHeight())
          editor.onDidContentSizeChange(fit)
          fit()
        }}
        options={{
          readOnly: true, domReadOnly: true, wordWrap: 'on', minimap: { enabled: false },
          lineNumbers: 'off', folding: false, fontSize: 13, scrollBeyondLastLine: false,
          automaticLayout: true, contextmenu: false,
          scrollbar: { vertical: 'hidden', alwaysConsumeMouseWheel: false },
        }}
      />
    </div>
  )
}
