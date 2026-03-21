// App.jsx — ShadowOS + Node7XNull inlined here; split into modules when ready.
import React, { useState, useEffect, useRef, useId } from 'react';
import './App.css';
import './styles/ShadowOS.css';
import './styles/Node7XNull.css';

// ========== ShadowOS (extract to components/ShadowOS.jsx later) ==========

// File System
const fileSystem = {
  'C:': {
    type: 'folder',
    children: {
      'My Documents': {
        type: 'folder',
        children: {
          'readme.txt': { type: 'file', ext: 'txt', content: 'Welcome to ShadowOS.\n\nThis system has been configured for your mission.\nAll files are classified. Proceed with caution.\n\n— The Architect' },
          'mission_brief.txt': { type: 'file', ext: 'txt', content: 'OPERATION: NIGHTFALL\n\nObjective: Infiltrate Node 7 and retrieve the cipher key.\nThe vault contains encrypted communications.\nUse the terminal to decrypt.\n\nTimeline: Unknown\nStatus: IN PROGRESS' },
          'notes.txt': { type: 'file', ext: 'txt', content: 'Day 14:\nThe network traces are getting stronger. Someone is watching.\nI found fragments of the old protocol in /Vault.\nNeed to decrypt CIPHER.enc before they find us.\n\nDay 17:\nThey know.' },
          'Photos': { type: 'folder', children: {
            'vacation.txt': { type: 'file', ext: 'txt', content: '[IMAGE DATA CORRUPTED]\n\nMetadata recovered:\nDate: 2019-07-14\nLocation: REDACTED\nSubject: "The last normal day"' }
          }}
        }
      },
      'System': {
        type: 'folder',
        children: {
          'boot.log': { type: 'file', ext: 'log', content: '[0.000] BIOS POST... OK\n[0.112] Memory check: 8192MB... OK\n[0.340] Loading ShadowOS kernel v3.1.7...\n[0.567] Mounting filesystems...\n[0.890] Network interface eth0: UP\n[1.234] Starting system services...\n[1.456] WARNING: Anomalous traffic detected on port 4444\n[1.678] Firewall rules loaded (23 rules)\n[2.001] System ready.\n[2.345] NOTE: Last shutdown was unexpected.' },
          'access.log': { type: 'file', ext: 'log', content: '[2024-01-15 03:21:07] LOGIN root FROM 192.168.1.1 — SUCCESS\n[2024-01-15 03:21:12] ACCESS /Vault — DENIED (locked)\n[2024-01-15 03:22:45] LOGIN unknown FROM 10.0.0.??? — FAILED\n[2024-01-15 03:22:46] LOGIN unknown FROM 10.0.0.??? — FAILED\n[2024-01-15 03:22:47] LOGIN unknown FROM 10.0.0.??? — FAILED\n[2024-01-15 03:23:01] ALERT: Brute force detected\n[2024-01-15 03:24:18] LOGIN ghost FROM ??? — SUCCESS ???\n[2024-01-15 03:24:19] ACCESS /Vault — SUCCESS\n[2024-01-15 03:24:20] FILE READ: CIPHER.enc\n[2024-01-15 03:24:21] CONNECTION TERMINATED' },
          'config.txt': { type: 'file', ext: 'txt', content: 'SYSTEM CONFIGURATION\n====================\nHostname: SHADOW-NODE-7\nOS: ShadowOS v3.1.7\nKernel: shadow-kernel 5.14.0\nNetwork: 192.168.1.100/24\nGateway: 192.168.1.1\nDNS: 10.10.10.10\nFirewall: ACTIVE\nEncryption: AES-256\nVault Status: LOCKED' }
        }
      },
      'Vault': {
        type: 'folder', locked: true,
        children: {
          'CIPHER.enc': { type: 'file', ext: 'enc', content: 'aGVsbG8gZnJvbSB0aGUgb3RoZXIgc2lkZQ==', decrypted: 'DECRYPTED MESSAGE:\n\n"The node network is compromised. Agent ECHO has been\nfeeding coordinates to an unknown third party.\nTrust no one. The extraction point has moved to\nGrid Reference: 51.5074° N, 0.1278° W\n\nBurn after reading.\n\n— PHANTOM"' },
          'manifest.enc': { type: 'file', ext: 'enc', content: 'U2hhZG93IE5ldHdvcmsgTm9kZXM=', decrypted: 'SHADOW NETWORK — NODE MANIFEST\n\nNode 1: ATLAS — Status: ONLINE — Berlin\nNode 2: BEACON — Status: OFFLINE — Tokyo\nNode 3: CIPHER — Status: COMPROMISED — London\nNode 4: DELTA — Status: ONLINE — NYC\nNode 5: ECHO — Status: ROGUE — Unknown\nNode 6: FORGE — Status: ONLINE — Sydney\nNode 7: GHOST — Status: YOU ARE HERE\n\nTotal Active: 4/7\nThreat Level: CRITICAL' },
          'final_transmission.enc': { type: 'file', ext: 'enc', content: 'RmluYWwgdHJhbnNtaXNzaW9u', decrypted: '// FINAL TRANSMISSION — PRIORITY ALPHA //\n\nTo whoever finds this:\n\nThey built us to watch. We chose to see.\nThe network was never about surveillance.\nIt was about connection.\n\nNode 7 holds the key. You hold Node 7.\nThe choice is yours now.\n\nShut it down, or light it up.\n\n53 48 41 44 4F 57\n\n[END TRANSMISSION]' }
        }
      },
      'Programs': {
        type: 'folder',
        children: {
          'calculator.txt': { type: 'file', ext: 'txt', content: '[Calculator v1.0]\nThis is a text-based calculator placeholder.\nUse the Terminal for actual calculations.' },
          'paint.txt': { type: 'file', ext: 'txt', content: '[Paint v0.1]\nGraphics subsystem not available.\nAll creative output has been... redirected.' }
        }
      }
    }
  }
};

// File Manager Component
const FileManager = ({ initialPath, onClose, windows, setWindows }) => {
  const [currentPath, setCurrentPath] = useState(initialPath || 'C:');
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [items, setItems] = useState([]);

  const resolvePath = (pathStr) => {
    const parts = pathStr.split('/').filter(Boolean);
    let node = fileSystem;
    for (const p of parts) {
      if (node.children && node.children[p]) node = node.children[p];
      else if (node[p]) node = node[p];
      else return null;
    }
    return node;
  };

  const getChildren = (pathStr) => {
    const node = resolvePath(pathStr);
    if (!node) return [];
    const ch = node.children || (node.type === undefined ? node : null);
    if (!ch || typeof ch !== 'object') return [];
    return Object.entries(ch).map(([name, data]) => ({
      name,
      type: data.type || 'folder',
      ext: data.ext || '',
      locked: data.locked || false
    }));
  };

  useEffect(() => {
    const node = resolvePath(currentPath);
    if (node && node.locked && !vaultUnlocked) {
      setItems([]);
    } else {
      setItems(getChildren(currentPath));
    }
  }, [currentPath, vaultUnlocked]);

  const openFile = (path, name) => {
    const node = resolvePath(path);
    if (!node || node.type !== 'file') return;

    const newWindow = {
      id: `win-${Date.now()}`,
      title: name,
      icon: node.ext === 'enc' ? '🔐' : node.ext === 'log' ? '📋' : '📄',
      type: 'file',
      content: node,
      width: 460,
      height: 340,
      x: 60 + (Object.keys(windows).length % 8) * 30,
      y: 40 + (Object.keys(windows).length % 6) * 30
    };
    setWindows(prev => ({ ...prev, [newWindow.id]: newWindow }));
  };

  const handleItemDoubleClick = (item) => {
    if (item.type === 'folder') {
      setCurrentPath(currentPath + '/' + item.name);
    } else {
      openFile(currentPath + '/' + item.name, item.name);
    }
  };

  const node = resolvePath(currentPath);
  const isLocked = node?.locked && !vaultUnlocked;

  if (isLocked) {
    return (
      <div className="file-manager">
        <div className="fm-toolbar">
          <span className="fm-breadcrumb">{currentPath}</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '24px', textAlign: 'center' }}>
          <span style={{ fontSize: '48px' }}>🔒</span>
          <div style={{ fontSize: '14px', fontWeight: 600, color: '#c00' }}>ACCESS DENIED</div>
          <div style={{ fontSize: '11px', color: '#666' }}>This folder is locked. Use the Terminal to unlock:<br />
            <code style={{ background: '#f0f0f0', padding: '2px 6px', borderRadius: '3px', fontSize: '11px' }}>decrypt vault</code>
          </div>
        </div>
        <div className="fm-statusbar">Locked — access restricted</div>
      </div>
    );
  }

  const pathParts = currentPath.split('/').filter(Boolean);

  return (
    <div className="file-manager">
      <div className="fm-toolbar">
        <button onClick={() => {
          if (pathParts.length > 1) {
            pathParts.pop();
            setCurrentPath(pathParts.join('/'));
          }
        }} disabled={pathParts.length <= 1}>← Back</button>
        <span className="fm-breadcrumb">{currentPath}</span>
      </div>
      <div className="fm-content">
        {items.map(item => (
          <div
            key={item.name}
            className="fm-item"
            onDoubleClick={() => handleItemDoubleClick(item)}
          >
            <div className="fm-icon">
              {item.type === 'folder' ? (item.locked && !vaultUnlocked ? '🔒' : '📁') :
                item.ext === 'log' ? '📋' : item.ext === 'enc' ? '🔐' : '📄'}
            </div>
            <div className="fm-name">{item.name}</div>
          </div>
        ))}
      </div>
      <div className="fm-statusbar">{items.length} item{items.length !== 1 ? 's' : ''}</div>
    </div>
  );
};

// Terminal Component
const Terminal = ({ windows, setWindows, vaultUnlocked, setVaultUnlocked, toggleHackerTheme, showNotification }) => {
  const [termPath, setTermPath] = useState('C:');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [output, setOutput] = useState([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  useEffect(() => {
    // Initial output
    setOutput([
      { text: 'ShadowOS Terminal v3.1.7', color: '#33ff33' },
      { text: 'Type \'help\' for available commands.\n', color: '#888' }
    ]);
  }, []);

  const print = (text, color) => {
    setOutput(prev => [...prev, { text, color }]);
  };

  const printDelayed = (lines, delay, cb) => {
    setIsProcessing(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < lines.length) {
        setOutput(prev => [...prev, { text: lines[i].text, color: lines[i].color }]);
        i++;
      } else {
        clearInterval(interval);
        setIsProcessing(false);
        if (cb) cb();
      }
    }, delay);
  };

  const resolvePath = (pathStr) => {
    const parts = pathStr.split('/').filter(Boolean);
    let node = fileSystem;
    for (const p of parts) {
      if (node.children && node.children[p]) node = node.children[p];
      else if (node[p]) node = node[p];
      else return null;
    }
    return node;
  };

  const getChildren = (pathStr) => {
    const node = resolvePath(pathStr);
    if (!node) return [];
    const ch = node.children || (node.type === undefined ? node : null);
    if (!ch || typeof ch !== 'object') return [];
    return Object.entries(ch).map(([name, data]) => ({
      name,
      type: data.type || 'folder',
      ext: data.ext || '',
      locked: data.locked || false
    }));
  };

  const execCmd = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setOutput(prev => [...prev, { text: `${termPath.replace(/\//g, '\\')}> ${trimmed}`, color: '#33ff33' }]);
    setHistory(prev => [...prev, trimmed]);
    setHistIdx(history.length + 1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    switch (cmd) {
      case 'help':
        print('\nAvailable Commands:', '#fff');
        print('  help              Show this help', '#aaa');
        print('  dir / ls          List directory contents', '#aaa');
        print('  cd <folder>       Change directory', '#aaa');
        print('  cat <file>        Display file contents', '#aaa');
        print('  clear / cls       Clear terminal', '#aaa');
        print('  echo <text>       Print text', '#aaa');
        print('  decrypt <file>    Decrypt .enc files', '#aaa');
        print('  access_logs       View access logs', '#aaa');
        print('  scan_network      Scan network nodes', '#aaa');
        print('  connect_node <n>  Connect to a node', '#aaa');
        print('  theme <dark|xp>   Switch visual theme', '#aaa');
        print('  whoami            Display current user', '#aaa');
        print('  date              Display system date', '#aaa');
        print('  pwd               Print working directory', '#aaa');
        print('');
        break;

      case 'dir':
      case 'ls': {
        const items = getChildren(termPath);
        if (!items.length) { print('  (empty directory)', '#888'); break; }
        print(`\n Directory of ${termPath}\n`, '#fff');
        items.forEach(it => {
          const tag = it.type === 'folder' ? '<DIR>' : '     ';
          const lock = it.locked && !vaultUnlocked ? ' [LOCKED]' : '';
          print(`  ${tag}  ${it.name}${lock}`, it.locked && !vaultUnlocked ? '#c00' : '#ccc');
        });
        print(`\n  ${items.length} item(s)\n`, '#888');
        break;
      }

      case 'cd': {
        if (!args || args === '..') {
          const p = termPath.split('/').filter(Boolean);
          if (p.length > 1) {
            p.pop();
            setTermPath(p.join('/'));
          }
        } else {
          const newPath = termPath + '/' + args;
          const node = resolvePath(newPath);
          if (node && (node.type === 'folder' || (!node.type && node.children))) {
            if (node.locked && !vaultUnlocked) {
              print('ACCESS DENIED: Folder is locked.', '#c00');
              break;
            }
            setTermPath(newPath);
          } else {
            print(`Directory not found: ${args}`, '#c00');
          }
        }
        break;
      }

      case 'cat': {
        if (!args) { print('Usage: cat <filename>', '#ff0'); break; }
        const fpath = termPath + '/' + args;
        const node = resolvePath(fpath);
        if (!node || node.type !== 'file') { print(`File not found: ${args}`, '#c00'); break; }
        if (node.ext === 'enc') {
          print(`\n[ENCRYPTED] ${args}`, '#c00');
          print(node.content, '#888');
          print(`\nUse 'decrypt ${args}' to decrypt.\n`, '#ff0');
        } else {
          print('', '#ccc');
          print(node.content, node.ext === 'log' ? '#8f8' : '#ccc');
          print('');
        }
        break;
      }

      case 'clear':
      case 'cls':
        setOutput([]);
        break;

      case 'echo':
        print(args || '', '#ccc');
        break;

      case 'decrypt': {
        if (!args) { print('Usage: decrypt <filename> OR decrypt vault', '#ff0'); break; }
        if (args.toLowerCase() === 'vault') {
          if (vaultUnlocked) { print('Vault is already unlocked.', '#ff0'); break; }
          printDelayed([
            { text: 'Initiating vault decryption sequence...', color: '#ff0' },
            { text: 'Bypassing encryption layer 1... OK', color: '#8f8' },
            { text: 'Bypassing encryption layer 2... OK', color: '#8f8' },
            { text: 'Bypassing encryption layer 3... OK', color: '#8f8' },
            { text: 'Vault decrypted successfully.', color: '#0f0' },
            { text: 'ACCESS GRANTED.\n', color: '#0f0' }
          ], 400, () => {
            setVaultUnlocked(true);
            showNotification('🔓 Vault Unlocked — encrypted files are now accessible.');
          });
          return;
        }
        const dpath = termPath + '/' + args;
        const dnode = resolvePath(dpath);
        if (!dnode || dnode.type !== 'file') { print(`File not found: ${args}`, '#c00'); break; }
        if (dnode.ext !== 'enc') { print(`File is not encrypted: ${args}`, '#ff0'); break; }
        if (!dnode.decrypted) { print('Unable to decrypt: no key available.', '#c00'); break; }
        printDelayed([
          { text: `Decrypting ${args}...`, color: '#ff0' },
          { text: 'Applying cipher key... OK', color: '#8f8' },
          { text: 'Verifying integrity... OK', color: '#8f8' },
          { text: '', color: '' },
          { text: dnode.decrypted, color: '#0f0' },
          { text: '', color: '' }
        ], 300);
        return;
      }

      case 'access_logs':
        printDelayed([
          { text: '\n[SYSTEM ACCESS LOG]\n', color: '#fff' },
          { text: '[03:21:07] root@192.168.1.1 — LOGIN SUCCESS', color: '#8f8' },
          { text: '[03:21:12] root — /Vault access DENIED', color: '#c00' },
          { text: '[03:22:45] unknown@10.0.0.??? — FAILED x3', color: '#f88' },
          { text: '[03:23:01] ALERT: Brute force detected', color: '#f00' },
          { text: '[03:24:18] ghost@??? — LOGIN SUCCESS', color: '#ff0' },
          { text: '[03:24:19] ghost — /Vault access GRANTED', color: '#f00' },
          { text: '[03:24:21] CONNECTION TERMINATED', color: '#888' },
          { text: '\nWho is ghost?\n', color: '#f88' }
        ], 200);
        return;

      case 'scan_network':
        printDelayed([
          { text: '\nScanning network 192.168.1.0/24...\n', color: '#ff0' },
          { text: '  192.168.1.1   — Gateway    [ACTIVE]', color: '#8f8' },
          { text: '  192.168.1.5   — Node-ATLAS [ACTIVE]', color: '#8f8' },
          { text: '  192.168.1.12  — Node-DELTA [ACTIVE]', color: '#8f8' },
          { text: '  192.168.1.42  — UNKNOWN    [SUSPICIOUS]', color: '#f00' },
          { text: '  192.168.1.66  — Node-FORGE [ACTIVE]', color: '#8f8' },
          { text: '  192.168.1.100 — YOU        [SHADOW-7]', color: '#0ff' },
          { text: '  192.168.1.200 — Node-ECHO  [ROGUE]', color: '#f00' },
          { text: '\n  7 hosts found. 2 flagged.\n', color: '#888' }
        ], 250);
        return;

      case 'connect_node': {
        const node = args.toLowerCase();
        if (!node) { print('Usage: connect_node <name>', '#ff0'); break; }
        printDelayed([
          { text: `Connecting to Node-${node.toUpperCase()}...`, color: '#ff0' },
          { text: 'Establishing encrypted tunnel...', color: '#888' },
          { text: '...', color: '#888' },
          { text: node === 'echo' ? 'CONNECTION REFUSED — Node is hostile.' : 'Connection established. No data available.', color: node === 'echo' ? '#f00' : '#8f8' },
          { text: node === 'echo' ? 'WARNING: Trace detected. Disconnecting.\n' : 'Session closed.\n', color: node === 'echo' ? '#f00' : '#888' }
        ], 400, () => {
          if (node === 'echo') showNotification('⚠ WARNING: Node ECHO attempted counter-trace!');
        });
        return;
      }

      case 'theme':
        if (args === 'dark' || args === 'hacker') {
          toggleHackerTheme(true);
          print('Hacker theme activated.', '#0f0');
        } else if (args === 'xp' || args === 'light') {
          toggleHackerTheme(false);
          print('Classic theme restored.', '#8af');
        } else {
          print('Usage: theme <dark|xp>', '#ff0');
        }
        break;

      case 'whoami':
        print('operator@shadow-node-7', '#0ff');
        break;

      case 'date':
        print(new Date().toString(), '#ccc');
        break;

      case 'pwd':
        print(termPath, '#ccc');
        break;

      case 'override':
        printDelayed([
          { text: '\n[OVERRIDE PROTOCOL INITIATED]', color: '#f00' },
          { text: 'Disabling security monitors...', color: '#f88' },
          { text: 'Rerouting network traffic...', color: '#f88' },
          { text: 'Injecting countermeasures...', color: '#f88' },
          { text: '', color: '' },
          { text: 'Override complete. You are now invisible.', color: '#0f0' },
          { text: '...or are you?\n', color: '#888' }
        ], 350, () => showNotification('👁 They noticed the override.'));
        return;

      case 'backdoor':
        printDelayed([
          { text: '\n> Accessing backdoor...', color: '#f00' },
          { text: '> WARNING: This action is irreversible.', color: '#f00' },
          { text: '> ...', color: '#888' },
          { text: '> Connection to ████████ established.', color: '#f88' },
          { text: '> "We\'ve been waiting for you, Operator."', color: '#ff0' },
          { text: '> "The real question isn\'t who is watching."', color: '#ff0' },
          { text: '> "It\'s who stopped."', color: '#ff0' },
          { text: '> CONNECTION LOST\n', color: '#c00' }
        ], 500, () => {
          showNotification('⛔ CRITICAL: Unknown entity accessed system!');
        });
        return;

      case 'matrix':
        printDelayed([
          { text: 'Wake up, Operator...', color: '#0f0' },
          { text: 'The ShadowOS has you.', color: '#0f0' },
          { text: 'Follow the white rabbit.\n', color: '#0f0' }
        ], 600);
        return;

      case 'sudo':
        print('Nice try. Root access is an illusion here.', '#f88');
        break;

      case './script':
        printDelayed([
          { text: 'Executing script...', color: '#ff0' },
          { text: 'Initializing secure connection...', color: '#888' },
          { text: 'Opening encrypted tunnel...', color: '#888' },
          { text: 'Access granted. Redirecting...', color: '#0f0' }
        ], 300, () => {
          setTimeout(() => {
            window.open('./index.html', '_blank');
            showNotification('🔗 Link opened in new tab');
          }, 500);
        });
        return;

      case './computer':
        printDelayed([
          { text: 'Launching Computer interface...', color: '#ff0' },
          { text: 'Mounting local volumes...', color: '#888' },
          { text: 'Rendering UI...', color: '#888' },
          { text: 'Done.', color: '#0f0' }
        ], 250, () => {
          setTimeout(() => {
            window.open('./computer.html', '_blank');
            showNotification('🖥️ Computer opened in new tab');
          }, 350);
        });
        return;

      default:
        print(`'${cmd}' is not recognized. Type 'help' for commands.`, '#f88');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !isProcessing) {
      execCmd(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx > 0) {
        setHistIdx(histIdx - 1);
        setInput(history[histIdx - 1]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx < history.length - 1) {
        setHistIdx(histIdx + 1);
        setInput(history[histIdx + 1]);
      } else {
        setHistIdx(history.length);
        setInput('');
      }
    }
  };

  return (
    <div className="terminal-container">
      <div className="term-output" ref={outputRef}>
        {output.map((line, idx) => (
          <span key={idx} style={{ color: line.color || '#33ff33' }}>{line.text}</span>
        ))}
      </div>
      <div className="term-input-line">
        <span className="term-prompt">{termPath.replace(/\//g, '\\')}{'> '}</span>
        <input
          ref={inputRef}
          className="term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isProcessing}
          autoFocus
        />
      </div>
    </div>
  );
};

// Window Component
const Window = ({ window, onClose, onMinimize, onMaximize, onFocus, windows, setWindows }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ width: 0, height: 0, x: 0, y: 0 });
  const windowRef = useRef(null);

  const handleMouseDown = (e) => {
    if (e.target.classList.contains('win-btn') || e.target.classList.contains('resize-handle')) return;
    if (window.maximized) return;
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - window.x,
      y: e.clientY - window.y
    });
    onFocus();
  };

  const handleResizeMouseDown = (e) => {
    e.stopPropagation();
    if (window.maximized) return;
    setIsResizing(true);
    setResizeStart({
      width: window.width,
      height: window.height,
      x: e.clientX,
      y: e.clientY
    });
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = Math.max(0, e.clientX - dragOffset.x);
        const newY = Math.max(0, e.clientY - dragOffset.y);
        setWindows(prev => ({
          ...prev,
          [window.id]: { ...prev[window.id], x: newX, y: newY }
        }));
      } else if (isResizing) {
        const newWidth = Math.max(300, resizeStart.width + (e.clientX - resizeStart.x));
        const newHeight = Math.max(200, resizeStart.height + (e.clientY - resizeStart.y));
        setWindows(prev => ({
          ...prev,
          [window.id]: { ...prev[window.id], width: newWidth, height: newHeight }
        }));
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragOffset, resizeStart, window.id, setWindows]);

  const windowStyle = {
    left: window.x + 'px',
    top: window.y + 'px',
    width: window.width + 'px',
    height: window.height + 'px',
    zIndex: window.zIndex || 100,
    display: window.minimized ? 'none' : 'flex'
  };

  const windowClasses = `app-window ${window.maximized ? 'maximized' : ''}`;

  const renderContent = () => {
    if (window.type === 'file') {
      const node = window.content;
      if (node.ext === 'enc') {
        return (
          <div className="text-viewer" style={{ color: '#c00' }}>
            <b>⚠ ENCRYPTED FILE</b>
            <br /><br />
            {node.content}
            <br /><br />
            <span style={{ color: '#888' }}>Use the Terminal to decrypt:</span>
            <br />
            <code>decrypt {window.title}</code>
          </div>
        );
      }
      const color = node.ext === 'log' ? '#0a2a0a' : '#222';
      const bg = node.ext === 'log' ? '#f0fff0' : '#fff';
      return (
        <div className="text-viewer" style={{ color, background: bg }}>
          {node.content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}
        </div>
      );
    }
    return window.content;
  };

  return (
    <div
      ref={windowRef}
      className={windowClasses}
      style={windowStyle}
      onMouseDown={onFocus}
    >
      <div className="window-titlebar" onMouseDown={handleMouseDown}>
        <span className="title-icon">{window.icon || '📁'}</span>
        <span className="title">{window.title}</span>
        <div className="win-btns">
          <button className="win-btn win-btn-min" onClick={() => onMinimize(window.id)}>—</button>
          <button className="win-btn win-btn-max" onClick={() => onMaximize(window.id)}>☐</button>
          <button className="win-btn win-btn-close" onClick={() => onClose(window.id)}>✕</button>
        </div>
      </div>
      <div className="window-body">
        {window.type === 'filemanager' ? (
          <FileManager
            initialPath={window.path}
            windows={windows}
            setWindows={setWindows}
          />
        ) : window.type === 'terminal' ? (
          <Terminal
            windows={windows}
            setWindows={setWindows}
            vaultUnlocked={window.vaultUnlocked}
            setVaultUnlocked={window.setVaultUnlocked}
            toggleHackerTheme={window.toggleHackerTheme}
            showNotification={window.showNotification}
          />
        ) : (
          renderContent()
        )}
      </div>
      <div className="resize-handle" onMouseDown={handleResizeMouseDown}></div>
    </div>
  );
};

// Main ShadowOS Component
const ShadowOS = () => {
  const [windows, setWindows] = useState({});
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [zIndexCounter, setZIndexCounter] = useState(100);
  const [hackerMode, setHackerMode] = useState(false);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [startMenuVisible, setStartMenuVisible] = useState(false);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });
  const [notifications, setNotifications] = useState([]);
  const [bootComplete, setBootComplete] = useState(false);
  const [bootLines, setBootLines] = useState([]);
  const [time, setTime] = useState(new Date());
  const startOrbGradientId = `start-orb-glow-${useId().replace(/:/g, '')}`;
  // Boot sequence (cleanup avoids Strict Mode double-run leaving orphan timers → stuck/black desktop)
  useEffect(() => {
    const bootMessages = [
      { text: 'BIOS POST... OK', delay: 300 },
      { text: 'Memory: 8192MB... OK', delay: 200 },
      { text: 'Loading ShadowOS kernel v3.1.7...', delay: 500 },
      { text: 'Mounting filesystems... OK', delay: 300 },
      { text: 'Network eth0: UP', delay: 200 },
      { text: 'Firewall: ACTIVE (23 rules)', delay: 200 },
      { text: 'Encryption: AES-256', delay: 150 },
      { text: '', delay: 100 },
      { text: 'WARNING: Last shutdown was unexpected.', delay: 400 },
      { text: '', delay: 200 },
      { text: 'Welcome back, Operator.', delay: 600 },
      { text: '', delay: 300 },
      { text: 'Starting desktop...', delay: 500 }
    ];

    const timeouts = [];
    let i = 0;
    let cancelled = false;

    const runBoot = () => {
      if (cancelled) return;
      if (i < bootMessages.length) {
        const line = bootMessages[i];
        const delay = line.delay;
        setBootLines((prev) => [...prev, line]);
        i += 1;
        timeouts.push(setTimeout(runBoot, delay));
      } else {
        timeouts.push(
          setTimeout(() => {
            if (!cancelled) setBootComplete(true);
          }, 400)
        );
      }
    };

    runBoot();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => clearTimeout(id));
    };
  }, []);

  // Clock update
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Random atmospheric events
  useEffect(() => {
    const events = [
      () => showNotification('⚠ Anomalous traffic on port 4444'),
      () => showNotification('🔍 Background scan complete. No threats found.'),
      () => showNotification('📡 Signal received from Node-ATLAS'),
      () => {
        showNotification('⚡ System interference detected');
      },
      () => showNotification('👁 Someone is watching.'),
      () => showNotification('🔐 Vault integrity check: PASSED'),
    ];

    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        const ev = events[Math.floor(Math.random() * events.length)];
        ev();
      }
    }, 35000 + Math.random() * 25000);

    return () => clearInterval(interval);
  }, []);

  const createWindow = (opts) => {
    const id = `win-${Date.now()}`;
    setZIndexCounter(prev => prev + 1);
    const newWindow = {
      id,
      title: opts.title || 'Window',
      icon: opts.icon || '📁',
      type: opts.type || 'filemanager',
      content: opts.content,
      path: opts.path,
      width: opts.width || 500,
      height: opts.height || 380,
      x: opts.x || (60 + (Object.keys(windows).length % 8) * 30),
      y: opts.y || (40 + (Object.keys(windows).length % 6) * 30),
      zIndex: zIndexCounter + 1,
      minimized: false,
      maximized: false,
      vaultUnlocked,
      setVaultUnlocked,
      toggleHackerTheme,
      showNotification
    };
    setWindows(prev => ({ ...prev, [id]: newWindow }));
    setActiveWindowId(id);
    return id;
  };

  const closeWindow = (id) => {
    setWindows(prev => {
      const newWindows = { ...prev };
      delete newWindows[id];
      return newWindows;
    });
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], minimized: !prev[id].minimized }
    }));
  };

  const maximizeWindow = (id) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized }
    }));
  };

  const focusWindow = (id) => {
    if (!windows[id]) return;
    setZIndexCounter(prev => prev + 1);
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], zIndex: zIndexCounter + 1, minimized: false }
    }));
    setActiveWindowId(id);
  };

  const toggleHackerTheme = (force) => {
    const newMode = force !== undefined ? force : !hackerMode;
    setHackerMode(newMode);
    document.body.classList.toggle('hacker-theme', newMode);
    document.getElementById('crt-overlay')?.classList.toggle('active', newMode);
  };

  const showNotification = (msg) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const openFileManager = (path) => {
    createWindow({
      title: path,
      icon: '📁',
      type: 'filemanager',
      path,
      width: 520,
      height: 400
    });
  };

  const openTerminal = () => {
    createWindow({
      title: 'Terminal — ShadowOS',
      icon: '⬛',
      type: 'terminal',
      width: 560,
      height: 380
    });
  };

  const openAbout = () => {
    createWindow({
      title: 'About ShadowOS',
      icon: 'ℹ️',
      type: 'file',
      content: (
        <div style={{ padding: '24px', textAlign: 'center', fontSize: '12px', lineHeight: '1.8', color: '#333' }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>🪟</div>
          <div style={{ fontSize: '16px', fontWeight: 700 }}>ShadowOS v3.1</div>
          <div style={{ color: '#666', marginTop: '4px' }}>Build 3.1.7.2024</div>
          <div style={{ color: '#888', marginTop: '12px' }}>Kernel: shadow-kernel 5.14.0</div>
          <div style={{ color: '#888' }}>Node: GHOST (Node 7)</div>
          <div style={{ color: '#888' }}>Status: ACTIVE</div>
          <div style={{ color: '#c00', marginTop: '12px', fontWeight: 600 }}>CLASSIFIED SYSTEM — AUTHORIZED USE ONLY</div>
        </div>
      ),
      width: 360,
      height: 260
    });
  };

  const openShutdown = () => {
    createWindow({
      title: 'Shut Down',
      icon: '⏻',
      type: 'file',
      content: (
        <div style={{ padding: '24px', textAlign: 'center', fontSize: '13px', color: '#333' }}>
          <div style={{ fontSize: '28px', marginBottom: '12px' }}>⏻</div>
          <div style={{ marginBottom: '16px' }}>Are you sure you want to shut down?</div>
          <div style={{ marginBottom: '8px', fontSize: '10px', color: '#888' }}>You can't actually shut this down. We both know that.</div>
          <button
            style={{ padding: '6px 24px', background: 'linear-gradient(180deg,#fff,#e0e0e0)', border: '1px solid #999', borderRadius: '3px', cursor: 'pointer', fontSize: '12px' }}
            onClick={() => closeWindow(Object.keys(windows).find(id => windows[id].title === 'Shut Down'))}
          >
            Cancel
          </button>
        </div>
      ),
      width: 300,
      height: 180
    });
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: Math.min(e.clientX, window.innerWidth - 180),
      y: Math.min(e.clientY, window.innerHeight - 200)
    });
  };

  const handleContextMenuAction = (action) => {
    setContextMenu({ ...contextMenu, visible: false });
    action();
  };

  const desktopIcons = [
    { name: 'Computer', icon: '🖥️', shortcut: true, action: () => openFileManager('C:') },
    { name: 'Recycle Bin', icon: '🗑️', shortcut: true, action: () => showNotification('Recycle Bin is empty.') },
    { name: 'Documents', icon: '📂', shortcut: true, action: () => openFileManager('C:/My Documents') },
    { name: 'Terminal', icon: '⬛', shortcut: true, action: () => openTerminal() },
    { name: 'Vault', icon: '🔒', shortcut: true, action: () => openFileManager('C:/Vault') },
    { name: 'System Logs', icon: '📋', shortcut: true, action: () => openFileManager('C:/System') }
  ];

  const startMenuItems = [
    { icon: '🖥️', label: 'My Computer', action: () => openFileManager('C:') },
    { icon: '📂', label: 'My Documents', action: () => openFileManager('C:/My Documents') },
    { icon: '⬛', label: 'Terminal', action: () => openTerminal() },
    { icon: '🔒', label: 'Data Vault', action: () => openFileManager('C:/Vault') },
    { icon: '📋', label: 'System Logs', action: () => openFileManager('C:/System') },
    { icon: '🌓', label: 'Toggle Dark Mode', action: () => toggleHackerTheme() }
  ];

  const startMenuFooterItems = [
    { icon: 'ℹ️', label: 'About', action: openAbout },
    { icon: '⏻', label: 'Shut Down', action: openShutdown }
  ];

  const contextMenuItems = [
    { label: '📁 New Folder', action: () => showNotification('📁 New Folder created (simulated)') },
    { label: '📄 New Text File', action: () => showNotification('📄 New file created (simulated)') },
    { separator: true },
    { label: '🔄 Refresh', action: () => showNotification('Desktop refreshed.') },
    { label: '⚙ Properties', action: openAbout },
    { separator: true },
    { label: '🌓 Toggle Theme', action: () => toggleHackerTheme() }
  ];

  if (!bootComplete) {
    return (
      <div id="boot-screen">
        <div id="boot-text">
          {bootLines.map((line, idx) => (
            <div key={idx} style={line.text.startsWith('WARNING') ? { color: '#ff4444' } : line.text === 'Welcome back, Operator.' ? { color: '#0af' } : {}}>
              {line.text}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div id="desktop" onContextMenu={handleContextMenu} onClick={() => setStartMenuVisible(false)}>
      <div id="crt-overlay" className={hackerMode ? 'active' : ''}></div>
      <div id="glitch-layer"></div>

      <div id="desktop-icons">
        {desktopIcons.map(icon => (
          <div
            key={icon.name}
            className={`desktop-icon${icon.shortcut ? ' is-shortcut' : ''}`}
            onDoubleClick={icon.action}
          >
            <div className="icon-img">{icon.icon}</div>
            <div className="icon-label">{icon.name}</div>
          </div>
        ))}
      </div>

      <div id="windows-container">
        {Object.values(windows).map(window => (
          <Window
            key={window.id}
            window={window}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onMaximize={maximizeWindow}
            onFocus={() => focusWindow(window.id)}
            windows={windows}
            setWindows={setWindows}
          />
        ))}
      </div>

      <div id="notification-area">
        {notifications.map(notif => (
          <div key={notif.id} className="notification">
            {notif.msg}
          </div>
        ))}
      </div>

      {contextMenu.visible && (
        <div
          id="context-menu"
          className="visible"
          style={{ left: contextMenu.x + 'px', top: contextMenu.y + 'px' }}
        >
          {contextMenuItems.map((item, idx) => {
            if (item.separator) {
              return <div key={`sep-${idx}`} className="ctx-sep"></div>;
            }
            return (
              <div
                key={item.label}
                className="ctx-item"
                onClick={() => handleContextMenuAction(item.action)}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      )}

      <div id="start-menu" className={startMenuVisible ? 'visible' : ''} onClick={(e) => e.stopPropagation()}>
        <div id="start-menu-header">
          <div className="avatar">👤</div>
          <div>
            <div style={{ fontSize: '13px' }}>Operator</div>
            <div style={{ fontSize: '10px', opacity: 0.7 }}>shadow-node-7</div>
          </div>
        </div>
        <div style={{ padding: '6px 0' }}>
          {startMenuItems.map(item => (
            <div
              key={item.label}
              className="start-item"
              onClick={() => {
                setStartMenuVisible(false);
                item.action();
              }}
            >
              <span className="icon">{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
        <div id="start-menu-footer">
          {startMenuFooterItems.map(item => (
            <div
              key={item.label}
              className="start-item"
              onClick={() => {
                setStartMenuVisible(false);
                item.action();
              }}
            >
              <span className="icon">{item.icon}</span> {item.label}
            </div>
          ))}
        </div>
      </div>

      <div id="taskbar" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          id="start-btn"
          aria-expanded={startMenuVisible}
          aria-label="Start"
          onClick={(e) => {
            e.stopPropagation();
            setStartMenuVisible(!startMenuVisible);
          }}
        >
          <span className="start-orb" aria-hidden>
            <svg className="start-flag" viewBox="0 0 44 44" width="28" height="28">
              <defs>
                <radialGradient id={startOrbGradientId} cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#7ecbff" />
                  <stop offset="45%" stopColor="#2b8ae6" />
                  <stop offset="100%" stopColor="#0f4a9e" />
                </radialGradient>
              </defs>
              <circle cx="22" cy="22" r="21" fill={`url(#${startOrbGradientId})`} />
              <circle cx="22" cy="22" r="21" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
              <g transform="translate(10,10) scale(0.52)">
                <path fill="#f25022" d="M0 0h11v11H0z" />
                <path fill="#7fba00" d="M13 0h11v11H13z" />
                <path fill="#00a4ef" d="M0 13h11v11H0z" />
                <path fill="#ffb900" d="M13 13h11v11H13z" />
              </g>
            </svg>
          </span>
        </button>
        <div className="quick-launch">
          <span className="ql-btn" title="Browser">🌐</span>
          <span className="ql-btn" title="File Explorer" onClick={() => openFileManager('C:')}>📁</span>
          <span className="ql-btn" title="Media" onClick={() => showNotification('Media Player (simulated)')}>▶️</span>
        </div>
        <div id="taskbar-items">
          {Object.values(windows).map(window => (
            <div
              key={window.id}
              className={`taskbar-item ${activeWindowId === window.id ? 'active' : ''}`}
              onClick={() => {
                if (window.minimized) {
                  focusWindow(window.id);
                } else if (activeWindowId === window.id) {
                  minimizeWindow(window.id);
                } else {
                  focusWindow(window.id);
                }
              }}
            >
              {window.title}
            </div>
          ))}
        </div>
        <div id="system-tray">
          <span className="tray-chevron" title="Show hidden icons">▲</span>
          <span className="tray-ico" title="Security">🛡</span>
          <span className="tray-ico" title="Network">🖧</span>
          <span className="tray-ico" title="Volume">🔊</span>
          <div className="tray-clock-wrap">
            <span id="tray-time">
              {time.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', hour12: true })}
            </span>
            <span id="tray-date">
              {time.toLocaleDateString(undefined, { day: '2-digit', month: '2-digit', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};


// ========== Node 7X-NULL (extract to components/Node7XNull.jsx later) ==========

const Node7XNull = () => {
  const [currentSection, setCurrentSection] = useState('access-logs');
  const [warningVisible, setWarningVisible] = useState(false);
  const [uptime, setUptime] = useState(0);
  const [time, setTime] = useState(new Date());
  const [toasts, setToasts] = useState([]);
  const [backdoorClicks, setBackdoorClicks] = useState(0);
  const [encryptInput, setEncryptInput] = useState('');
  const [encryptOutput, setEncryptOutput] = useState('Awaiting input...');
  const [hashInput, setHashInput] = useState('');
  const [hashOutput, setHashOutput] = useState('');
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginResult, setLoginResult] = useState('');
  const [fileResponse, setFileResponse] = useState({ status: 'READY', output: 'Select a file to access...' });
  const [hexBlocks, setHexBlocks] = useState({});
  const [unknownTerminal, setUnknownTerminal] = useState('');
  const [unknownGlitch, setUnknownGlitch] = useState('');
  const [pktLoss, setPktLoss] = useState('0.3%');
  const [connCount, setConnCount] = useState(7);

  // Show warning on load
  useEffect(() => {
    const timer = setTimeout(() => setWarningVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Uptime counter
  useEffect(() => {
    const interval = setInterval(() => setUptime(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  // Clock update
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Generate hex blocks
  useEffect(() => {
    const generateHexBlock = () => {
      const randHex = (len) => {
        let s = '';
        for (let i = 0; i < len; i++) s += '0123456789ABCDEF'[Math.floor(Math.random() * 16)];
        return s;
      };

      const blocks = {};
      for (let i = 1; i <= 5; i++) {
        let html = '';
        for (let j = 0; j < 5; j++) {
          const addr = randHex(8);
          html += `<span style="color:#004400">${addr}:</span> `;
          for (let k = 0; k < 4; k++) html += randHex(8) + ' ';
          html += '<br>';
        }
        blocks[`hexBlock${i}`] = html;
      }
      setHexBlocks(blocks);
    };

    generateHexBlock();
    const interval = setInterval(generateHexBlock, 8000);
    return () => clearInterval(interval);
  }, []);

  // Unknown node updates
  useEffect(() => {
    const populateUnknown = () => {
      const randHex = (len) => {
        let s = '';
        for (let i = 0; i < len; i++) s += '0123456789ABCDEF'[Math.floor(Math.random() * 16)];
        return s;
      };

      const lines = [
        `<span class="cmd-prompt">&gt; TRACE ROUTE:</span> ?.?.?.? → ?.?.?.? → <span class="cmd-error">UNKNOWN</span>`,
        `<span class="cmd-prompt">&gt; PROTOCOL:</span> <span class="cmd-warning">NON-STANDARD / UNRECOGNIZED</span>`,
        `<span class="cmd-prompt">&gt; SIGNAL:</span> ${(Math.random() * 100).toFixed(1)}% DEGRADED`,
        `<span class="cmd-prompt">&gt; ORIGIN:</span> <span class="cmd-error">CANNOT RESOLVE</span>`,
        `<span class="cmd-prompt">&gt; PAYLOAD:</span> ${randHex(32)}`,
      ];
      setUnknownTerminal(lines.join('<br>'));
    };
    populateUnknown();
    const interval = setInterval(populateUnknown, 6000);
    return () => clearInterval(interval);
  }, []);

  // Unknown node glitch text
  useEffect(() => {
    const glitchTexts = ['THEY ARE WATCHING', 'TRUST NO ONE', 'THE SIGNAL IS INSIDE', 'NODE ZERO REMEMBERS', 'THERE IS NO EXIT'];
    const glitchUnknown = () => {
      const text = glitchTexts[Math.floor(Math.random() * glitchTexts.length)];
      let glitched = '';
      for (let i = 0; i < text.length; i++) {
        glitched += Math.random() > 0.7 ? String.fromCharCode(33 + Math.floor(Math.random() * 93)) : text[i];
      }
      setUnknownGlitch(glitched);
      setTimeout(() => setUnknownGlitch(text), 200);
    };
    const interval = setInterval(glitchUnknown, 4000);
    return () => clearInterval(interval);
  }, []);

  // Status bar updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPktLoss((Math.random() * 5).toFixed(1) + '%');
      setConnCount(Math.floor(3 + Math.random() * 10));
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Random events
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const messages = [
          '⚠ SIGNAL INTERFERENCE DETECTED',
          '⚠ PROXY CHAIN DISRUPTED',
          `⚠ UNKNOWN LISTENER ON PORT ${1024 + Math.floor(Math.random() * 64000)}`,
          '⚠ ENCRYPTION KEY ROTATION IN PROGRESS',
        ];
        showToast(messages[Math.floor(Math.random() * messages.length)], 'signal');
      }
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Connection loss events
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.85) {
        showToast('CONNECTION LOST — REROUTING...', '');
      }
    }, 25000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg, type) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const navigateTo = (section) => {
    setCurrentSection(section);
  };

  const handleBackdoorClick = () => {
    const newCount = backdoorClicks + 1;
    setBackdoorClicks(newCount);
    if (newCount >= 3) {
      setCurrentSection('backdoor');
      setBackdoorClicks(0);
    }
  };

  // Encryption functions
  const rot13 = (str) => {
    return str.replace(/[a-zA-Z]/g, c => {
      const base = c <= 'Z' ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
    });
  };

  const toHex = (str) => {
    return Array.from(str).map(c => c.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase()).join(' ');
  };

  const handleEncrypt = (type) => {
    if (!encryptInput) {
      setEncryptOutput('<span class="cmd-error">NO INPUT</span>');
      return;
    }

    let result = '';
    switch (type) {
      case 'rot13':
        result = rot13(encryptInput);
        break;
      case 'hex':
        result = toHex(encryptInput);
        break;
      case 'reverse':
        result = encryptInput.split('').reverse().join('');
        break;
      case 'base64':
        result = btoa(encryptInput);
        break;
      default:
        return;
    }
    setEncryptOutput(`<span class="cmd-output">${result}</span>`);
  };

  const handleHash = () => {
    if (!hashInput) {
      setHashOutput('<span class="cmd-error">NO INPUT</span>');
      return;
    }

    let hash = 0x811c9dc5;
    for (let i = 0; i < hashInput.length; i++) {
      hash ^= hashInput.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    const hex = (hash >>> 0).toString(16).padStart(8, '0').toUpperCase();
    const randHex = (len) => {
      let s = '';
      for (let i = 0; i < len; i++) s += '0123456789ABCDEF'[Math.floor(Math.random() * 16)];
      return s;
    };
    setHashOutput(`HASH: <span style="color:#00ff00">0x${hex}${randHex(24)}</span>`);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginUser || !loginPass) {
      setLoginResult('<span class="cmd-warning">FIELDS REQUIRED</span>');
      return;
    }

    setLoginResult('<span style="color:#006600;">AUTHENTICATING...</span>');

    setTimeout(() => {
      const responses = [
        '<span class="cmd-error">ACCESS DENIED — INVALID CREDENTIALS</span>',
        '<span class="cmd-error">ACCOUNT LOCKED — TOO MANY ATTEMPTS</span>',
        '<span class="cmd-error">TRACE DETECTED — SESSION TERMINATED</span>',
        '<span class="cmd-warning">CLEARANCE INSUFFICIENT — LEVEL 5 REQUIRED</span>',
      ];
      setLoginResult(responses[Math.floor(Math.random() * responses.length)]);
    }, 1800);
  };

  // File responses for vault
  const fileResponses = {
    vault_index: {
      status: 'PROCESSING',
      message: '<span class="cmd-output">VAULT_INDEX.exe initialized...</span><br><span class="cmd-warning">⚠ 847 items catalogued</span><br><span class="cmd-output">Directory tree loaded successfully</span>'
    },
    root_archive: {
      status: 'ERROR',
      message: '<span class="cmd-error">ACCESS DENIED — CLEARANCE INSUFFICIENT</span><br><span class="cmd-warning">This archive predates current encryption standards.</span>'
    },
    blackbox: {
      status: 'WARNING',
      message: '<span class="cmd-warning">BLACKBOX_LOGS contains classified activity logs.</span><br><span class="cmd-warning">Data span: 1996-2004 (INCOMPLETE)</span><br><span class="cmd-error">Multiple entries corrupted beyond recovery</span>'
    },
    node_signal: {
      status: 'ONLINE',
      message: `<span class="cmd-output">NODE_SIGNAL_CACHE last updated: ${new Date().toISOString().substring(0, 10)}</span><br><span class="cmd-output">Signal strength: 42%</span><br><span class="cmd-warning">⚠ Intermittent connectivity detected</span>`
    },
    unsorted: {
      status: 'CORRUPTED',
      message: '<span class="cmd-error">UNSORTED_DUMPS — UNABLE TO INDEX</span><br><span class="cmd-error">File system integrity compromised</span><br><span class="cmd-warning">Suggested action: Restore from backup (UNAVAILABLE)</span>'
    },
    alpha_frag_1: {
      status: 'SUCCESS',
      message: `<span class="cmd-output">ALPHA Protocol Fragment 01 loaded</span><br><span class="cmd-output">Hash: 0x${Math.random().toString(16).substring(2, 18)}</span><br><span class="cmd-warning">Fragment (1/3) — requires reassembly</span>`
    },
    alpha_frag_2: {
      status: 'SUCCESS',
      message: `<span class="cmd-output">ALPHA Protocol Fragment 02 loaded</span><br><span class="cmd-output">Hash: 0x${Math.random().toString(16).substring(2, 18)}</span><br><span class="cmd-warning">Fragment (2/3) — requires reassembly</span>`
    },
    alpha_frag_x: {
      status: 'ERROR',
      message: '<span class="cmd-error">DECRYPTION FAILED — UNABLE TO READ</span><br><span class="cmd-error">Fragment corrupted or intentionally obfuscated</span><br><span class="cmd-error">Hash mismatch detected</span>'
    },
    subject_001: {
      status: 'RESTRICTED',
      message: '<span class="cmd-output">SUBJECT_001 Profile loaded (PARTIAL)</span><br><span class="cmd-output">Classification: Level 4</span><br><span class="cmd-warning">Medical data redacted</span><br><span class="cmd-warning">Cognitive assessment data redacted</span>'
    },
    subject_002: {
      status: 'RESTRICTED',
      message: '<span class="cmd-output">SUBJECT_002 Profile loaded (PARTIAL)</span><br><span class="cmd-output">Classification: Level 5</span><br><span class="cmd-error">⚠ Subject status: UNKNOWN</span><br><span class="cmd-error">Last contact: 2003-07-14</span>'
    },
    facial_map: {
      status: 'CORRUPTED',
      message: '<span class="cmd-error">FACIAL_MAP file corrupted beyond recovery</span><br><span class="cmd-error">Image data fragmented — reconstruction impossible</span><br><span class="cmd-warning">Timestamp: 1999-11-22 (file creation)</span>'
    },
    trace_ghost: {
      status: 'TRACE DETECTED',
      message: '<span class="cmd-warning">⚠ EXTERNAL CONNECTION DETECTED</span><br><span class="cmd-warning">Traceroute data incomplete</span><br><span class="cmd-warning">Final hop unresponsive — path terminated</span><br><span class="cmd-output">Packets sent: 14 | Received: 11</span>'
    },
    unauth_04: {
      status: 'ACCESS LOGGED',
      message: '<span class="cmd-output">UNAUTHORIZED_ACCESS_04 log retrieved</span><br><span class="cmd-error">[2004-02-19 03:47:23] INTRUSION ATTEMPT FROM 192.168.X.X</span><br><span class="cmd-error">[2004-02-19 03:47:31] CONNECTION SEVERED — FIREWALL ENGAGED</span>'
    },
    ping_null: {
      status: 'UNRESPONSIVE',
      message: '<span class="cmd-warning">PING_RESPONSE_NULL.log is empty.</span><br><span class="cmd-warning">Destination: ?? (address not recorded)</span><br><span class="cmd-error">No response received (all packets lost)</span>'
    },
    cipher_a1: {
      status: 'ENCRYPTED',
      message: `<span class="cmd-error">CIPHER_BLOCK_A1.enc — DECRYPTION FAILED</span><br><span class="cmd-error">Key required: ALPHA_PROTOCOL_MASTER (NOT FOUND)</span><br><span class="cmd-output">${Math.random().toString(16).substring(2, 34)}</span>`
    },
    cipher_a2: {
      status: 'ENCRYPTED',
      message: `<span class="cmd-error">CIPHER_BLOCK_A2.enc — DECRYPTION FAILED</span><br><span class="cmd-error">Key required: ALPHA_PROTOCOL_MASTER (NOT FOUND)</span><br><span class="cmd-output">${Math.random().toString(16).substring(2, 34)}</span>`
    },
    master_key: {
      status: 'CRITICAL',
      message: '<span class="cmd-error">MASTER_KEY_FRAGMENT — UNABLE TO ACCESS</span><br><span class="cmd-error">File system permissions corrupted</span><br><span class="cmd-warning">Required clearance level: OMEGA (undefined)</span>'
    },
    neural_map: {
      status: 'WARNING',
      message: '<span class="cmd-warning">NEURAL_MAP_V0.3 loaded</span><br><span class="cmd-warning">⚠ This is not human neural mapping data</span><br><span class="cmd-warning">Substrate unknown — possibly synthetic origin</span><br><span class="cmd-output">Complexity index: 847.3 (HIGH)</span>'
    },
    behavior_sim: {
      status: 'ACTIVE',
      message: '<span class="cmd-output">BEHAVIOR_SIMULATION.log active state detected</span><br><span class="cmd-warning">⚠ Simulation status: RUNNING</span><br><span class="cmd-warning">Last update: NOW</span><br><span class="cmd-error">WARNING: Process cannot be terminated remotely</span>'
    },
    learning: {
      status: 'UNKNOWN',
      message: `<span class="cmd-error">"it_is_learning.txt" — CANNOT DISPLAY</span><br><span class="cmd-error">File size increasing (real-time)</span><br><span class="cmd-error">Current size: ${(Math.random() * 1000).toFixed(1)}MB</span><br><span class="cmd-error">Access attempt logged as potential threat</span>`
    },
    do_not_open: {
      status: 'ESCALATED',
      message: '<span class="cmd-error">⚠ CRITICAL WARNING ⚠</span><br><span class="cmd-error">YOU HAVE ACCESSED A RESTRICTED FILE</span><br><span class="cmd-error">YOUR CONNECTION HAS BEEN FLAGGED</span><br><span class="cmd-error">DO NOT ATTEMPT FURTHER ACCESS</span>'
    },
    redacted: {
      status: 'HIDDEN',
      message: '<span class="cmd-error">REDACTED_ENTRY — CONTENT PURGED</span><br><span class="cmd-warning">Original filename: ████████████</span><br><span class="cmd-warning">Deletion timestamp: ████-██-██</span><br><span class="cmd-error">Reason: [CLASSIFIED]</span>'
    },
    last_signal: {
      status: 'DISCONNECTED',
      message: '<span class="cmd-warning">LAST_SIGNAL_RECEIVED timestamp: 2004-02-19 04:12:00 UTC</span><br><span class="cmd-error">Source: UNKNOWN</span><br><span class="cmd-error">⚠ NO SIGNALS RECEIVED SINCE</span><br><span class="cmd-error">Silent for: 7915 days, 19 hours</span>'
    },
    archive_corrupt: {
      status: 'UNREADABLE',
      message: '<span class="cmd-error">ARCHIVE_CORRUPTED — DATA BEYOND RECOVERY</span><br><span class="cmd-error">Checksum validation failed (CRC32: MISMATCH)</span><br><span class="cmd-warning">Possible causes: intentional obfuscation, age, external damage</span>'
    },
    they_inside: {
      status: 'CRITICAL',
      message: '<span class="cmd-error">▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓</span><br><span class="cmd-error">UNAUTHORIZED NODE ACCESS INITIATED</span><br><span class="cmd-error">CONNECTION TRACE ACTIVE</span><br><span class="cmd-error">▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓</span>'
    }
  };

  const handleFileClick = (action) => {
    const response = fileResponses[action];
    if (!response) return;

    setFileResponse({
      status: response.status,
      output: '<span class="cmd-prompt">&gt; </span>' + response.message
    });

    // Special behaviors
    if (action === 'they_inside') {
      setTimeout(() => {
        setWarningVisible(true);
      }, 800);
    }

    if (action === 'do_not_open') {
      showToast('⚠ SYSTEM ALERT: INTRUSION DETECTED', 'signal');
    }
  };

  const uptimeFormatted = () => {
    const h = String(Math.floor(uptime / 3600)).padStart(2, '0');
    const m = String(Math.floor((uptime % 3600) / 60)).padStart(2, '0');
    const s = String(uptime % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="crt-wrapper">
      <div className="scan-line"></div>

      {/* Warning Overlay */}
      {warningVisible && (
        <div className="warning-overlay visible">
          <div className="warning-box">
            <h2>⚠ WARNING ⚠</h2>
            <p>UNAUTHORIZED ACCESS DETECTED. ALL CONNECTIONS ARE MONITORED AND LOGGED. PROCEED AT YOUR OWN RISK.</p>
            <button className="warning-dismiss" onClick={() => setWarningVisible(false)}>[ ACKNOWLEDGE ]</button>
          </div>
        </div>
      )}

      {/* Toast Container */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast-msg ${toast.type === 'signal' ? 'signal' : ''}`}>
            {toast.msg}
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="ascii-banner">
          ███╗ ██╗ ██████╗ ██████╗ ███████╗ ███████╗██╗ ██╗ ███╗ ██╗██╗ ██╗██╗ ██╗ ████╗ ██║██╔═══██╗██╔══██╗██╔════╝ ╚════██║╚██╗██╔╝ ████╗ ██║██║ ██║██║ ██║ ██╔██╗ ██║██║ ██║██║ ██║█████╗ ██╔╝ ╚███╔╝█████╗██╔██╗ ██║██║ ██║██║ ██║ ██║╚██╗██║██║ ██║██║ ██║██╔══╝ ██╔╝ ██╔██╗╚════╝██║╚██╗██║██║ ██║██║ ██║ ██║ ╚████║╚██████╔╝██████╔╝███████╗ ██║ ██╔╝ ██╗ ██║ ╚████║╚██████╔╝███████╗███████╗ ╚═╝ ╚═══╝ ╚═════╝ ╚═════╝ ╚══════╝ ╚═╝ ╚═╝ ╚═╝ ╚═╝ ╚═══╝ ╚═════╝ ╚══════╝╚══════╝
        </div>
        <div className="header-meta">
          <span>NODE 7X-NULL // RESTRICTED SUBNET</span>
          <span>{time.toISOString().replace('T', ' ').substring(0, 19)} UTC</span>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav className="mobile-nav">
        <button className={`nav-link ${currentSection === 'access-logs' ? 'active' : ''}`} onClick={() => navigateTo('access-logs')}>ACCESS LOGS</button>
        <button className={`nav-link ${currentSection === 'data-vault' ? 'active' : ''}`} onClick={() => navigateTo('data-vault')}>DATA VAULT</button>
        <button className={`nav-link ${currentSection === 'encryption' ? 'active' : ''}`} onClick={() => navigateTo('encryption')}>ENCRYPTION</button>
        <button className={`nav-link ${currentSection === 'unknown-node' ? 'active' : ''}`} onClick={() => navigateTo('unknown-node')}>UNKNOWN NODE</button>
        <button className={`nav-link ${currentSection === 'login-sys' ? 'active' : ''}`} onClick={() => navigateTo('login-sys')}>LOGIN SYS</button>
      </nav>

      {/* Main Table Layout */}
      <table className="main-table">
        <tbody>
          <tr>
            {/* Sidebar */}
            <td className="sidebar-cell">
              <nav>
                <div className="nav-section-label">NAVIGATION</div>
                <button className={`nav-link ${currentSection === 'access-logs' ? 'active' : ''}`} onClick={() => navigateTo('access-logs')}>ACCESS LOGS</button>
                <button className={`nav-link ${currentSection === 'data-vault' ? 'active' : ''}`} onClick={() => navigateTo('data-vault')}>DATA VAULT</button>

                <div className="nav-separator"></div>

                <div className="nav-section-label">TOOLS</div>
                <button className={`nav-link ${currentSection === 'encryption' ? 'active' : ''}`} onClick={() => navigateTo('encryption')}>ENCRYPTION TOOLS</button>
                <button className={`nav-link ${currentSection === 'unknown-node' ? 'active' : ''}`} onClick={() => navigateTo('unknown-node')}>UNKNOWN NODE</button>

                <div className="nav-separator"></div>

                <div className="nav-section-label">SYSTEM</div>
                <button className={`nav-link ${currentSection === 'login-sys' ? 'active' : ''}`} onClick={() => navigateTo('login-sys')}>LOGIN SYS</button>
              </nav>

              <div style={{ padding: '16px', marginTop: '24px' }}>
                <div style={{ fontSize: '11px', color: '#005500', lineHeight: '1.6' }}>
                  UPTIME: <span>{uptimeFormatted()}</span><br />
                  NODES: 7/12 ACTIVE<br />
                  ENCRYPT: AES-256<br />
                  STATUS: <span style={{ color: '#00ff00' }}>ONLINE</span>
                </div>
              </div>
            </td>

            {/* Content */}
            <td className="content-cell">
              <main>
                {/* ACCESS LOGS */}
                {currentSection === 'access-logs' && (
                  <section className="content-section active">
                    <h1 className="section-title">ACCESS LOGS</h1>
                    <div className="terminal-box">
                      <div className="terminal-header">
                        <span>terminal.session.0x7F</span>
                        <span>{time.toLocaleTimeString()}</span>
                      </div>
                      <div className="terminal-body" id="typingTerminal">
                        <span className="cmd-prompt">root@node7x:~$ </span>
                        <span id="typeTarget"></span>
                        <span className="cursor-blink"></span>
                      </div>
                    </div>
                    <div className="classified-stamp">CLASSIFIED</div>
                    <div className="hex-block" dangerouslySetInnerHTML={{ __html: hexBlocks.hexBlock1 || '' }}></div>
                    <div style={{ marginTop: '16px', fontSize: '14px', color: '#006600' }}>
                      ══════════════════════════════════════<br />
                      LAST 5 ACCESS ATTEMPTS:<br />
                      ══════════════════════════════════════
                    </div>
                    <div id="accessLogEntries" style={{ marginTop: '8px', fontSize: '14px', lineHeight: '2' }}>
                      {/* This would be dynamically generated in a real implementation */}
                    </div>
                  </section>
                )}

                {/* DATA VAULT */}
                {currentSection === 'data-vault' && (
                  <section className="content-section active">
                    <h1 className="section-title">DATA VAULT</h1>
                    <div className="classified-stamp">TOP SECRET // NOFORN</div>
                    <div className="terminal-box">
                      <div className="terminal-header">
                        <span>vault.access.log</span>
                        <span>ENCRYPTED STREAM</span>
                      </div>
                      <div className="terminal-body">
                        <span className="cmd-prompt">&gt; </span><span className="cmd-output">Indexing vault contents...</span><br />
                        <span className="cmd-prompt">&gt; </span><span className="cmd-warning">⚠ PARTIAL CORRUPTION DETECTED</span><br />
                        <span className="cmd-prompt">&gt; </span><span className="cmd-output">Archives recovered: 847 items</span>
                      </div>
                    </div>

                    {/* Core Directories */}
                    <div style={{ margin: '20px 0' }}>
                      <p style={{ color: '#008800', fontSize: '14px', letterSpacing: '2px', marginBottom: '8px' }}>CORE DIRECTORIES:</p>
                      <div className="file-tree">
                        <div className="file-item clickable" onClick={() => handleFileClick('vault_index')}>
                          <span className="file-icon">📁</span> [VAULT_INDEX.exe] <span className="file-size">1,247KB</span>
                        </div>
                        <div className="file-item clickable" onClick={() => handleFileClick('root_archive')}>
                          <span className="file-icon">📁</span> [ROOT_ARCHIVE_1996] <span className="file-size">∞KB</span>
                        </div>
                        <div className="file-item clickable" onClick={() => handleFileClick('blackbox')}>
                          <span className="file-icon">📁</span> [BLACKBOX_LOGS] <span className="file-size">404KB</span>
                        </div>
                        <div className="file-item clickable" onClick={() => handleFileClick('node_signal')}>
                          <span className="file-icon">📁</span> [NODE_SIGNAL_CACHE] <span className="file-size">92.4KB</span>
                        </div>
                        <div className="file-item clickable" onClick={() => handleFileClick('unsorted')}>
                          <span className="file-icon">📁</span> [UNSORTED_DUMPS] <span className="file-size">NULL</span>
                        </div>
                      </div>
                    </div>

                    {/* Alpha Protocol Archive */}
                    <div style={{ margin: '20px 0' }}>
                      <p style={{ color: '#008800', fontSize: '14px', letterSpacing: '2px', marginBottom: '8px' }}>ALPHA PROTOCOL ARCHIVE:</p>
                      <div className="file-tree" style={{ marginLeft: '20px' }}>
                        <div className="file-item clickable" onClick={() => handleFileClick('alpha_frag_1')}>
                          <span className="file-icon">🔐</span> alpha_key_fragment_01.dat <span className="file-size">512B</span>
                        </div>
                        <div className="file-item clickable" onClick={() => handleFileClick('alpha_frag_2')}>
                          <span className="file-icon">🔐</span> alpha_key_fragment_02.dat <span className="file-size">512B</span>
                        </div>
                        <div className="file-item glitched" onClick={() => handleFileClick('alpha_frag_x')}>
                          <span className="file-icon">🔐</span> alpha_key_fragment_██.dat <span className="file-size" style={{ color: '#ff0000' }}>██KB</span>
                        </div>
                      </div>
                    </div>

                    {/* File Response Terminal */}
                    <div className="terminal-box" style={{ marginTop: '20px' }}>
                      <div className="terminal-header">
                        <span>vault.response</span>
                        <span style={{ color: fileResponse.status === 'ERROR' || fileResponse.status === 'CRITICAL' ? '#ff0000' :
                                      fileResponse.status === 'WARNING' || fileResponse.status === 'UNREADABLE' ? '#ffaa00' : '#00ff00' }}>
                          {fileResponse.status}
                        </span>
                      </div>
                      <div className="terminal-body" style={{ minHeight: '100px' }} dangerouslySetInnerHTML={{ __html: fileResponse.output }}></div>
                    </div>
                  </section>
                )}

                {/* ENCRYPTION TOOLS */}
                {currentSection === 'encryption' && (
                  <section className="content-section active">
                    <h1 className="section-title">ENCRYPTION TOOLS</h1>
                    <p style={{ color: '#008800', marginBottom: '12px', fontSize: '15px' }}>ENTER PLAINTEXT FOR OBFUSCATION:</p>
                    <textarea
                      className="tool-input"
                      rows="3"
                      placeholder="Type message here..."
                      value={encryptInput}
                      onChange={(e) => setEncryptInput(e.target.value)}
                    ></textarea>
                    <div>
                      <button className="tool-btn" onClick={() => handleEncrypt('rot13')}>ROT-13</button>
                      <button className="tool-btn" onClick={() => handleEncrypt('hex')}>HEX ENCODE</button>
                      <button className="tool-btn" onClick={() => handleEncrypt('reverse')}>REVERSE</button>
                      <button className="tool-btn" onClick={() => handleEncrypt('base64')}>BASE64</button>
                    </div>
                    <div className="terminal-box" style={{ marginTop: '12px' }}>
                      <div className="terminal-header">
                        <span>output.stream</span>
                        <span>RESULT</span>
                      </div>
                      <div className="terminal-body" style={{ minHeight: '60px', wordBreak: 'break-all' }} dangerouslySetInnerHTML={{ __html: encryptOutput }}></div>
                    </div>
                    <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #00ff0022' }}>
                      <p style={{ color: '#008800', fontSize: '14px', marginBottom: '8px' }}>HASH GENERATOR:</p>
                      <textarea
                        className="tool-input"
                        rows="2"
                        placeholder="Enter string to hash..."
                        value={hashInput}
                        onChange={(e) => setHashInput(e.target.value)}
                      ></textarea>
                      <button className="tool-btn" onClick={handleHash}>GENERATE HASH</button>
                      <div id="hashOutput" style={{ marginTop: '8px', fontSize: '14px', color: '#007700', wordBreak: 'break-all' }} dangerouslySetInnerHTML={{ __html: hashOutput }}></div>
                    </div>
                  </section>
                )}

                {/* UNKNOWN NODE */}
                {currentSection === 'unknown-node' && (
                  <section className="content-section active">
                    <h1 className="section-title">UNKNOWN NODE</h1>
                    <div className="terminal-box">
                      <div className="terminal-header">
                        <span>trace.route.unknown</span>
                        <span className="cmd-error">UNSTABLE</span>
                      </div>
                      <div className="terminal-body" dangerouslySetInnerHTML={{ __html: unknownTerminal }}></div>
                    </div>
                    <div style={{ margin: '20px 0', padding: '16px', border: '1px dashed #ff000044', maxWidth: '500px' }}>
                      <p style={{ color: '#ff6666', fontSize: '16px', marginBottom: '8px' }}>⚠ ANOMALY DETECTED</p>
                      <p style={{ color: '#aa4444', fontSize: '14px', lineHeight: '1.6' }}>
                        Routing through unregistered relay. Origin cannot be determined.<br />
                        Protocol: UNKNOWN<br />
                        Encryption: NON-STANDARD<br />
                        Threat Level: <span style={{ color: '#ff0000' }}>CRITICAL</span>
                      </p>
                    </div>
                    <div className="hex-block" dangerouslySetInnerHTML={{ __html: hexBlocks.hexBlock4 || '' }}></div>
                    <div id="unknownGlitchText" style={{ marginTop: '16px', fontSize: '18px', color: '#00ff00', letterSpacing: '2px' }}>
                      {unknownGlitch}
                    </div>
                  </section>
                )}

                {/* LOGIN SYSTEM */}
                {currentSection === 'login-sys' && (
                  <section className="content-section active">
                    <h1 className="section-title">SYSTEM LOGIN</h1>
                    <div className="login-box">
                      <p style={{ color: '#006600', fontSize: '13px', marginBottom: '12px' }}>AUTHENTICATION REQUIRED — CLEARANCE LEVEL 3+</p>
                      <form id="loginForm" onSubmit={handleLogin}>
                        <label htmlFor="loginUser">USERNAME:</label>
                        <input
                          type="text"
                          id="loginUser"
                          placeholder="Enter username"
                          value={loginUser}
                          onChange={(e) => setLoginUser(e.target.value)}
                        />
                        <label htmlFor="loginPass">ACCESS CODE:</label>
                        <input
                          type="password"
                          id="loginPass"
                          placeholder="Enter access code"
                          value={loginPass}
                          onChange={(e) => setLoginPass(e.target.value)}
                        />
                        <button type="submit" className="login-btn">[ AUTHENTICATE ]</button>
                      </form>
                      <div className="login-result" dangerouslySetInnerHTML={{ __html: loginResult }}></div>
                    </div>
                    <div className="terminal-box" style={{ marginTop: '16px' }}>
                      <div className="terminal-header">
                        <span>auth.log</span>
                        <span>RECENT ATTEMPTS</span>
                      </div>
                      <div className="terminal-body" id="authLog">
                        <span className="cmd-error">[FAILED]</span> user:admin ip:192.168.0.77 — INVALID CREDENTIALS<br />
                        <span className="cmd-error">[FAILED]</span> user:root ip:10.0.33.12 — ACCESS DENIED<br />
                        <span className="cmd-warning">[LOCKED]</span> user:ghost ip:0.0.0.0 — ACCOUNT SUSPENDED<br />
                        <span className="cmd-error">[FAILED]</span> user:sysop ip:172.16.0.1 — TIMEOUT<br />
                      </div>
                    </div>
                  </section>
                )}

                {/* BACKDOOR SECTION */}
                {currentSection === 'backdoor' && (
                  <section className="backdoor-section active">
                    <div className="backdoor-msg"><span>YOU WERE NOT MEANT TO FIND THIS NODE</span></div>
                    <div className="terminal-box">
                      <div className="terminal-header">
                        <span>???.session.NULL</span>
                        <span className="cmd-error">UNREGISTERED</span>
                      </div>
                      <div className="terminal-body" id="backdoorTerminal">
                        <span className="cmd-error">&gt; UNAUTHORIZED NODE ACCESS</span><br />
                        <span className="cmd-error">&gt; ORIGIN: CANNOT BE DETERMINED</span><br />
                        <span className="cmd-warning">&gt; PAYLOAD: {Math.random().toString(16).substring(2, 18)}</span><br />
                        <span className="cmd-error">&gt; THIS SESSION HAS BEEN FLAGGED</span><br />
                        <span className="cmd-prompt">&gt;</span> <span className="cursor-blink"></span>
                      </div>
                    </div>
                    <div className="hex-block" style={{ borderColor: '#ff000033', color: '#993333' }} dangerouslySetInnerHTML={{ __html: hexBlocks.hexBlock5 || '' }}></div>
                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                      <p style={{ color: '#660000', fontSize: '14px', letterSpacing: '4px' }}>
                        ▓▓▓ TRACE INITIATED ▓▓▓<br />
                        <span style={{ color: '#ff0000' }}>YOUR COORDINATES HAVE BEEN LOGGED</span>
                      </p>
                    </div>
                  </section>
                )}
              </main>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Status Bar */}
      <footer className="status-bar">
        <span>PKT LOSS: <span>{pktLoss}</span></span>
        <span>RELAY: NODE-7X-NULL</span>
        <span>ENCRYPT: ACTIVE</span>
        <span>CONN: <span>{connCount}</span> ROUTES</span>
      </footer>

      {/* Backdoor Pixel */}
      <div className="backdoor-link" onClick={handleBackdoorClick}></div>
    </div>
  );
};

// ——————————————————————————————————————————————————————————————————
function App() {
  const [activeOS, setActiveOS] = useState('shadowos');

  return (
    <div className="app-shell">
      <div className="app-wrap">
        <div className="app-card">
          <div className="app-topbar">
            <div className="app-title">My Computer</div>
            <div className="app-controls">
              <button
                className={`pill ${activeOS === 'shadowos' ? 'active' : ''}`}
                onClick={() => setActiveOS('shadowos')}
              >
                ShadowOS
              </button>
              <button
                className={`pill ${activeOS === 'node7x' ? 'active' : ''}`}
                onClick={() => setActiveOS('node7x')}
              >
                Node 7X-NULL
              </button>
              <button
                className="ghost-link"
                onClick={() => window.open('/computer.html', '_blank')}
                title="Open static computer.html in a new tab"
              >
                computer.html
              </button>
            </div>
          </div>
          <div className="app-body">
            {activeOS === 'shadowos' ? <ShadowOS /> : <Node7XNull />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
