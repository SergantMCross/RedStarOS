// components/Node7XNull.js
import React, { useState, useEffect } from 'react';
import '../styles/Node7XNull.css';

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

export default Node7XNull;