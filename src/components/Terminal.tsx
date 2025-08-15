import { useEffect, useRef } from 'react';
import { useStore } from '../store';
// @ts-expect-error
import { Terminal as XTerm } from 'xterm';
import 'xterm/css/xterm.css';

export default function Terminal() {
  const logs = useStore((s) => s.logs);
  const termRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<any>(null);

  useEffect(() => {
    if (!termRef.current) return;
    if (!xtermRef.current) {
      xtermRef.current = new XTerm({
        rows: 20,
        theme: {
          background: '#18181b',
          foreground: '#fafafa',
        },
      });
      xtermRef.current.open(termRef.current);
    }
    xtermRef.current.clear();
    logs.forEach((log: string) => xtermRef.current.writeln(log));
  }, [logs]);

  return (
    <div className="border rounded bg-black p-2 overflow-auto resize-y max-h-[40vh]">
      <div ref={termRef} style={{ width: '100%', height: '300px' }} />
    </div>
  );
}
