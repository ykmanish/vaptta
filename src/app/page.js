'use client'

import { useEffect, useState } from 'react'

export default function TrojanAnalysisPage() {
  const [isClient, setIsClient] = useState(false)
  
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Styles object
  const styles = {
    // Global styles
    global: {
      body: {
        fontFamily: "'JetBrains Mono', 'Courier New', monospace",
        background: '#000000',
        color: '#ffffff',
        overflowX: 'hidden',
        lineHeight: 1.5,
        margin: 0,
        padding: 0,
        boxSizing: 'border-box',
      },
      '*': {
        margin: 0,
        padding: 0,
        boxSizing: 'border-box',
      }
    },
    
    // Threat Environment
    threatEnvironment: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
      overflow: 'hidden',
    },
    
    threatEnvironmentBefore: {
      content: "''",
      position: 'absolute',
      width: '200%',
      height: '200%',
      background: `
        radial-gradient(circle at 20% 20%, rgba(255, 10, 60, 0.15) 0%, transparent 40%),
        radial-gradient(circle at 80% 80%, rgba(0, 255, 245, 0.1) 0%, transparent 40%),
        radial-gradient(circle at 50% 50%, rgba(176, 38, 255, 0.08) 0%, transparent 50%)
      `,
      animation: 'threatPulse 15s ease-in-out infinite',
    },
    
    scanGrid: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundImage: `
        linear-gradient(rgba(255, 10, 60, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 10, 60, 0.05) 1px, transparent 1px)
      `,
      backgroundSize: '50px 50px',
      animation: 'gridScroll 20s linear infinite',
    },
    
    threatScanner: {
      position: 'absolute',
      width: '100%',
      height: '3px',
      background: 'linear-gradient(90deg, transparent, #ff0a3c 30%, #00fff5 50%, #ff0a3c 70%, transparent)',
      boxShadow: '0 0 30px rgba(255, 10, 60, 0.5)',
      animation: 'scanVertical 5s ease-in-out infinite',
      filter: 'blur(1px)',
    },
    
    // Critical Alert Bar
    criticalAlertBar: {
      background: 'linear-gradient(90deg, #ff0a3c 0%, #ff3d00 100%)',
      padding: '12px 0',
      textAlign: 'center',
      fontWeight: 700,
      fontSize: '11px',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      animation: 'alertPulse 1.5s ease-in-out infinite',
      borderBottom: '2px solid #ffd600',
      boxShadow: '0 5px 30px rgba(255, 10, 60, 0.5)',
      position: 'sticky',
      top: 0,
      zIndex: 200,
      color: '#ffffff', // Fixed: Added explicit white color
    },
    
    // Command Header
    commandHeader: {
      background: 'linear-gradient(180deg, #0d0d0d 0%, #000000 100%)',
      borderBottom: '3px solid #ff0a3c',
      padding: '25px 50px',
      boxShadow: '0 8px 40px rgba(0, 0, 0, 0.8)',
      position: 'sticky',
      top: '38px',
      zIndex: 150,
      backdropFilter: 'blur(20px)',
    },
    
    headerGrid: {
      maxWidth: '1800px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'auto 1fr auto',
      gap: '40px',
      alignItems: 'center',
    },
    
    systemLogo: {
      fontFamily: "'Orbitron', monospace",
      fontSize: '28px',
      fontWeight: 900,
      background: 'linear-gradient(135deg, #ff0a3c 0%, #00fff5 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text', // Added standard property
      textShadow: 'none', // Remove text-shadow as it interferes with gradient text
      letterSpacing: '3px',
    },
    
    threatMetrics: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
    },
    
    metricBox: {
      background: '#1a1a1a',
      border: '1px solid #404040',
      borderLeft: '3px solid #ff0a3c',
      padding: '12px 20px',
      borderRadius: '4px',
      textAlign: 'center',
    },
    
    metricLabel: {
      fontSize: '9px',
      color: '#8a8a8a',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      marginBottom: '5px',
    },
    
    metricValue: {
      fontSize: '20px',
      fontWeight: 800,
      fontFamily: "'Orbitron', monospace",
      color: '#ffffff', // Fixed: Added default white color
    },
    
    systemStatus: {
      display: 'flex',
      gap: '15px',
      alignItems: 'center',
    },
    
    statusIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '11px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      color: '#ffffff', // Fixed: Added explicit color
    },
    
    statusLed: {
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      animation: 'ledPulse 2s infinite',
    },
    
    // Main Container
    container: {
      maxWidth: '1800px',
      margin: '0 auto',
      padding: '50px',
    },
    
    // Threat Hero
    threatHero: {
      background: 'linear-gradient(135deg, rgba(255, 10, 60, 0.2) 0%, rgba(0, 0, 0, 0.4) 100%)',
      border: '2px solid #ff0a3c',
      borderRadius: '12px',
      padding: '50px',
      marginBottom: '50px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: `
        0 20px 60px rgba(255, 10, 60, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.1)
      `,
    },
    
    threatClassification: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: '#ff0a3c',
      color: '#000000',
      padding: '10px 25px',
      fontSize: '11px',
      fontWeight: 800,
      letterSpacing: '3px',
      textTransform: 'uppercase',
      marginBottom: '25px',
      boxShadow: '0 5px 20px rgba(255, 10, 60, 0.5)',
    },
    
    classificationIcon: {
      fontSize: '18px',
      animation: 'rotate 3s linear infinite',
      color: '#000000', // Fixed: Ensure icon is black
    },
    
    heroTitle: {
      fontFamily: "'Orbitron', monospace",
      fontSize: '64px',
      fontWeight: 900,
      background: 'linear-gradient(135deg, #ffffff 0%, #ff0a3c 50%, #00fff5 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text', // Added standard property
      marginBottom: '20px',
      letterSpacing: '5px',
      textTransform: 'uppercase',
      lineHeight: 1.1,
    },
    
    heroSubtitle: {
      fontSize: '16px',
      color: '#8a8a8a',
      maxWidth: '900px',
      lineHeight: 1.8,
    },
    
    // Grid System
    analysisGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(550px, 1fr))',
      gap: '30px',
      marginBottom: '40px',
    },
    
    // Threat Card
    threatCard: {
      background: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)',
      border: '1px solid #404040',
      borderRadius: '8px',
      padding: '35px',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.6)',
    },
    
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
    },
    
    cardTitleGroup: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
    },
    
    cardIcon: {
      width: '40px',
      height: '40px',
      background: '#242424',
      border: '2px solid #ff0a3c',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      color: '#ffffff', // Fixed: Added explicit color for emoji
    },
    
    cardTitle: {
      fontFamily: "'Orbitron', monospace",
      fontSize: '18px',
      fontWeight: 700,
      color: '#00fff5',
      textTransform: 'uppercase',
      letterSpacing: '2px',
    },
    
    severityBadge: {
      padding: '8px 18px',
      fontSize: '9px',
      fontWeight: 800,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      borderRadius: '4px',
      background: '#ff0a3c',
      color: '#000000',
      boxShadow: '0 4px 15px rgba(255, 10, 60, 0.5)',
    },
    
    // Threat List
    threatList: {
      listStyle: 'none',
    },
    
    threatListItem: {
      padding: '15px 0',
      borderBottom: '1px solid #2a2a2a',
      fontSize: '13px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '15px',
      transition: 'all 0.3s',
      color: '#ffffff', // Fixed: Added explicit white color
    },
    
    // Malware Types
    malwareTypes: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      marginTop: '25px',
    },
    
    malwareCard: {
      background: '#242424',
      border: '2px solid #404040',
      borderRadius: '6px',
      padding: '25px',
      textAlign: 'center',
      transition: 'all 0.3s',
      position: 'relative',
      overflow: 'hidden',
    },
    
    malwareIndex: {
      fontFamily: "'Orbitron', monospace",
      fontSize: '42px',
      fontWeight: 900,
      color: '#ff0a3c',
      textShadow: '0 0 20px rgba(255, 10, 60, 0.5)',
      marginBottom: '15px',
    },
    
    malwareName: {
      fontSize: '11px',
      color: '#8a8a8a',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      lineHeight: 1.4,
    },
    
    // Attack Chain
    attackChain: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    
    chainStep: {
      background: '#242424',
      border: '1px solid #404040',
      borderLeft: '4px solid #ff0a3c',
      borderRadius: '6px',
      padding: '25px',
      display: 'flex',
      alignItems: 'center',
      gap: '25px',
      transition: 'all 0.3s',
      position: 'relative',
    },
    
    stepNumber: {
      fontFamily: "'Orbitron', monospace",
      fontSize: '32px',
      fontWeight: 900,
      color: '#ff0a3c',
      width: '60px',
      height: '60px',
      background: '#0d0d0d',
      border: '2px solid #ff0a3c',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    
    stepInfo: {
      flex: 1,
    },
    
    stepLabel: {
      fontSize: '12px',
      color: '#8a8a8a',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      marginBottom: '5px',
    },
    
    stepDescription: {
      fontSize: '14px',
      color: '#ffffff',
      fontWeight: 500,
    },
    
    // Case Study
    caseStudyCard: {
      gridColumn: '1 / -1',
      background: 'linear-gradient(135deg, rgba(176, 38, 255, 0.15) 0%, rgba(0, 0, 0, 0.6) 100%)',
      border: '2px solid #b026ff',
      position: 'relative',
    },
    
    featureGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginTop: '30px',
    },
    
    featureBox: {
      background: '#242424',
      border: '1px solid #404040',
      borderRadius: '6px',
      padding: '25px',
      textAlign: 'center',
      transition: 'all 0.3s',
    },
    
    featureEmoji: {
      fontSize: '48px',
      marginBottom: '15px',
      display: 'block',
    },
    
    featureText: {
      fontSize: '11px',
      color: '#8a8a8a',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    
    // Impact Visualization
    impactGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '25px',
      marginTop: '30px',
    },
    
    impactBox: {
      background: '#242424',
      border: '2px solid #404040',
      borderTop: '5px solid #ff0a3c',
      borderRadius: '6px',
      padding: '30px',
      textAlign: 'center',
      transition: 'all 0.3s',
    },
    
    impactIcon: {
      fontSize: '56px',
      marginBottom: '20px',
      display: 'block',
    },
    
    impactLabel: {
      fontSize: '11px',
      color: '#8a8a8a',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      lineHeight: 1.6,
    },
    
    // Defense Matrix
    defenseGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '20px',
      marginTop: '30px',
    },
    
    defenseItem: {
      background: '#242424',
      border: '1px solid #404040',
      borderLeft: '4px solid #00ff88',
      borderRadius: '6px',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      transition: 'all 0.3s',
    },
    
    defenseIcon: {
      fontSize: '36px',
      flexShrink: 0,
    },
    
    defenseText: {
      fontSize: '13px',
      lineHeight: 1.6,
      color: '#ffffff', // Fixed: Added explicit white color
    },
    
    // Full Width
    fullWidth: {
      gridColumn: '1 / -1',
    },
    
    // Command Footer
    commandFooter: {
      background: 'linear-gradient(180deg, #000000 0%, #0d0d0d 100%)',
      borderTop: '3px solid #ff0a3c',
      padding: '50px',
      textAlign: 'center',
      marginTop: '80px',
      boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.8)',
    },
    
    footerWarning: {
      fontFamily: "'Orbitron', monospace",
      fontSize: '24px',
      fontWeight: 700,
      color: '#00fff5',
      textShadow: '0 0 20px rgba(0, 255, 245, 0.4)',
      maxWidth: '1000px',
      margin: '0 auto',
      lineHeight: 1.8,
    },
    
    // Responsive
    '@media (max-width: 1400px)': {
      analysisGrid: {
        gridTemplateColumns: '1fr',
      },
    },
    
    '@media (max-width: 768px)': {
      container: {
        padding: '25px',
      },
      commandHeader: {
        padding: '20px 25px',
      },
      headerGrid: {
        gridTemplateColumns: '1fr',
        gap: '20px',
      },
      heroTitle: {
        fontSize: '36px',
      },
      threatHero: {
        padding: '30px',
      },
      malwareTypes: {
        gridTemplateColumns: '1fr',
      },
      impactGrid: {
        gridTemplateColumns: '1fr',
      },
      defenseGrid: {
        gridTemplateColumns: '1fr',
      },
      threatMetrics: {
        gridTemplateColumns: 'repeat(2, 1fr)',
      },
    },
  }

  // CSS Keyframes as a style tag
  const Keyframes = () => (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&family=Orbitron:wght@700;900&display=swap');
      
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      body {
        font-family: 'JetBrains Mono', 'Courier New', monospace;
        background: #000000;
        color: #ffffff;
        overflow-x: hidden;
        line-height: 1.5;
      }
      
      @keyframes threatPulse {
        0%, 100% { transform: translate(-25%, -25%) scale(1); }
        50% { transform: translate(-25%, -25%) scale(1.1); }
      }
      
      @keyframes gridScroll {
        0% { transform: translateY(0); }
        100% { transform: translateY(50px); }
      }
      
      @keyframes scanVertical {
        0%, 100% { top: 0; opacity: 0; }
        10%, 90% { opacity: 1; }
        50% { top: 100%; }
      }
      
      @keyframes glitchText {
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
        100% { transform: translate(0); }
      }
      
      @keyframes alertPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.85; }
      }
      
      @keyframes ledPulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.2); }
      }
      
      @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      
      .glitch {
        animation: glitchText 0.3s infinite;
        color: #ffffff;
      }
      
      .threatCard:hover {
        transform: translateY(-8px);
        border-color: #00fff5;
        box-shadow: 0 20px 60px rgba(0, 255, 245, 0.3);
      }
      
      .threatCard:hover::before {
        opacity: 1;
      }
      
      .threatList li:hover {
        padding-left: 10px;
        color: #00fff5;
      }
      
      .malwareCard:hover {
        border-color: #ff0a3c;
        transform: scale(1.05);
      }
      
      .malwareCard:hover::before {
        left: 100%;
      }
      
      .chainStep:hover {
        border-left-width: 8px;
        border-left-color: #00fff5;
        transform: translateX(5px);
      }
      
      .featureBox:hover {
        background: #1a1a1a;
        border-color: #b026ff;
      }
      
      .impactBox:hover {
        transform: translateY(-5px);
        border-top-color: #00fff5;
        box-shadow: 0 15px 40px rgba(0, 255, 245, 0.2);
      }
      
      .defenseItem:hover {
        border-left-width: 8px;
        background: #1a1a1a;
      }
      
      .threatCard::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: linear-gradient(90deg, #ff0a3c, #00fff5, #b026ff);
        opacity: 0;
        transition: opacity 0.4s;
      }
      
      .threatHero::before {
        content: '⚠';
        position: absolute;
        top: -50px;
        right: -50px;
        font-size: 300px;
        opacity: 0.05;
        transform: rotate(-15deg);
      }
      
      .caseStudyCard::after {
        content: '🔒';
        position: absolute;
        bottom: -30px;
        right: -30px;
        font-size: 200px;
        opacity: 0.05;
      }
      
      .footerWarning::before {
        content: '⚠ ';
        color: #ff0a3c;
        font-size: 32px;
      }
      
      .threatList li::before {
        content: '>';
        color: #ff0a3c;
        font-weight: 700;
        font-size: 16px;
        flex-shrink: 0;
      }
      
      .malwareCard::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 10, 60, 0.2), transparent);
        transition: left 0.5s;
      }
      
      .threatEnvironment::before {
        content: '';
        position: absolute;
        width: 200%;
        height: 200%;
        background: 
          radial-gradient(circle at 20% 20%, rgba(255, 10, 60, 0.15) 0%, transparent 40%),
          radial-gradient(circle at 80% 80%, rgba(0, 255, 245, 0.1) 0%, transparent 40%),
          radial-gradient(circle at 50% 50%, rgba(176, 38, 255, 0.08) 0%, transparent 50%);
        animation: threatPulse 15s ease-in-out infinite;
      }
    `}</style>
  )

  return (
    <>
      <Keyframes />
      
      {/* Threat Environment */}
      <div style={styles.threatEnvironment} className="threatEnvironment">
        <div style={styles.scanGrid}></div>
        <div style={styles.threatScanner}></div>
      </div>

      {/* Critical Alert Bar */}
      <div style={styles.criticalAlertBar}>
        <span className="glitch">⚠ THREAT DETECTED ⚠ MALWARE ANALYSIS IN PROGRESS ⚠ SECURITY LEVEL: CRITICAL ⚠</span>
      </div>

      {/* Command Center Header */}
      <header style={styles.commandHeader}>
        <div style={styles.headerGrid}>
          <div style={styles.systemLogo}>CYBERDEFENSE</div>
          
          <div style={styles.threatMetrics}>
            <div style={styles.metricBox}>
              <div style={styles.metricLabel}>Threat Level</div>
              <div style={{...styles.metricValue, color: '#ff0a3c'}}>CRITICAL</div>
            </div>
            <div style={styles.metricBox}>
              <div style={styles.metricLabel}>Risk Score</div>
              <div style={{...styles.metricValue, color: '#ff3d00'}}>9.8/10</div>
            </div>
            <div style={styles.metricBox}>
              <div style={styles.metricLabel}>Incidents</div>
              <div style={{...styles.metricValue, color: '#ff3d00'}}>12,847</div>
            </div>
            <div style={styles.metricBox}>
              <div style={styles.metricLabel}>Systems</div>
              <div style={{...styles.metricValue, color: '#00fff5'}}>ACTIVE</div>
            </div>
          </div>

          <div style={styles.systemStatus}>
            <div style={styles.statusIndicator}>
              <span style={{...styles.statusLed, background: '#ff0a3c', boxShadow: '0 0 15px rgba(255, 10, 60, 0.5)'}}></span>
              <span>THREAT</span>
            </div>
            <div style={styles.statusIndicator}>
              <span style={{...styles.statusLed, background: '#00ff88', boxShadow: '0 0 15px rgba(0, 255, 136, 0.5)'}}></span>
              <span>ONLINE</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main style={styles.container}>
        {/* Threat Hero */}
        <section style={styles.threatHero} className="threatHero">
          <div style={styles.threatClassification}>
            <span style={styles.classificationIcon}>☢</span>
            <span>MALWARE CLASSIFICATION: TROJAN HORSE</span>
          </div>
          <h1 style={styles.heroTitle}>TROJAN HORSE MALWARE</h1>
          <p style={styles.heroSubtitle}>
            Advanced persistent threat utilizing social engineering and deceptive packaging to infiltrate systems. 
            This malware class represents one of the most dangerous cyber weapons, granting attackers complete remote access 
            and control while remaining undetected. Immediate defensive action required.
          </p>
        </section>

        {/* Analysis Grid */}
        <div style={styles.analysisGrid}>
          {/* Threat Definition */}
          <article style={styles.threatCard} className="threatCard">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleGroup}>
                <div style={styles.cardIcon}>🎯</div>
                <h2 style={styles.cardTitle}>Threat Definition</h2>
              </div>
              <span style={{...styles.severityBadge, background: '#ff0a3c'}}>CRITICAL</span>
            </div>
            <ul style={styles.threatList} className="threatList">
              <li style={styles.threatListItem}>Malicious software downloaded disguised as legitimate files</li>
              <li style={styles.threatListItem}>Opens wide backdoor for remote control access</li>
              <li style={styles.threatListItem}>Does not self-replicate unlike viruses or worms</li>
              <li style={styles.threatListItem}>Requires user interaction to execute and install</li>
              <li style={{...styles.threatListItem, borderBottom: 'none'}}>Named after the Greek "Trojan Horse" deception tactic</li>
            </ul>
            
            <div style={styles.malwareTypes}>
              <div style={styles.malwareCard} className="malwareCard">
                <div style={styles.malwareIndex}>01</div>
                <div style={styles.malwareName}>Remote Access<br/>Trojan (RAT)</div>
              </div>
              <div style={styles.malwareCard} className="malwareCard">
                <div style={styles.malwareIndex}>02</div>
                <div style={styles.malwareName}>Backdoor<br/>Trojan</div>
              </div>
              <div style={styles.malwareCard} className="malwareCard">
                <div style={styles.malwareIndex}>03</div>
                <div style={styles.malwareName}>Banking<br/>Trojan</div>
              </div>
            </div>
          </article>

          {/* Attack Chain */}
          <article style={styles.threatCard} className="threatCard">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleGroup}>
                <div style={styles.cardIcon}>⚡</div>
                <h2 style={styles.cardTitle}>Attack Chain</h2>
              </div>
              <span style={{...styles.severityBadge, background: '#ff3d00'}}>EXECUTION</span>
            </div>
            <div style={styles.attackChain}>
              <div style={styles.chainStep} className="chainStep">
                <div style={styles.stepNumber}>01</div>
                <div style={styles.stepInfo}>
                  <div style={styles.stepLabel}>Delivery Phase</div>
                  <div style={styles.stepDescription}>Delivered via phishing email or fake download links</div>
                </div>
              </div>
              <div style={styles.chainStep} className="chainStep">
                <div style={styles.stepNumber}>02</div>
                <div style={styles.stepInfo}>
                  <div style={styles.stepLabel}>Installation Phase</div>
                  <div style={styles.stepDescription}>User installs or opens the malicious file</div>
                </div>
              </div>
              <div style={styles.chainStep} className="chainStep">
                <div style={styles.stepNumber}>03</div>
                <div style={styles.stepInfo}>
                  <div style={styles.stepLabel}>Execution Phase</div>
                  <div style={styles.stepDescription}>Trojan runs silently in the background</div>
                </div>
              </div>
              <div style={styles.chainStep} className="chainStep">
                <div style={styles.stepNumber}>04</div>
                <div style={styles.stepInfo}>
                  <div style={styles.stepLabel}>Command & Control</div>
                  <div style={styles.stepDescription}>Attacker gains remote control and steals sensitive data</div>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Case Study */}
        <article style={{...styles.threatCard, ...styles.caseStudyCard}} className="threatCard caseStudyCard">
          <div style={styles.cardHeader}>
            <div style={styles.cardTitleGroup}>
              <div style={styles.cardIcon}>🏴‍☠️</div>
              <h2 style={styles.cardTitle}>Case Study: ZEUS Trojan</h2>
            </div>
            <span style={{...styles.severityBadge, background: '#ff0a3c'}}>REAL THREAT</span>
          </div>
          <p style={{ color: '#8a8a8a', fontSize: '14px', marginBottom: '20px', lineHeight: 1.8 }}>
            One of the most notorious and dangerous banking Trojans in cybersecurity history. ZEUS has stolen 
            millions in credentials and caused catastrophic financial damage globally. This advanced persistent 
            threat utilized keylogging, form grabbing, and man-in-the-browser attacks.
          </p>
          <div style={styles.featureGrid}>
            <div style={styles.featureBox} className="featureBox">
              <span style={styles.featureEmoji}>📹</span>
              <div style={styles.featureText}>Discovered<br/>in 2007</div>
            </div>
            <div style={styles.featureBox} className="featureBox">
              <span style={styles.featureEmoji}>🛡</span>
              <div style={styles.featureText}>Most Dangerous<br/>Banking Trojan</div>
            </div>
            <div style={styles.featureBox} className="featureBox">
              <span style={styles.featureEmoji}>☁</span>
              <div style={styles.featureText}>Spread Through<br/>Phishing Campaigns</div>
            </div>
            <div style={styles.featureBox} className="featureBox">
              <span style={styles.featureEmoji}>🏦</span>
              <div style={styles.featureText}>Targeted Online<br/>Banking Users</div>
            </div>
            <div style={styles.featureBox} className="featureBox">
              <span style={styles.featureEmoji}>💉</span>
              <div style={styles.featureText}>Used Keylogging<br/>& Web Injection</div>
            </div>
          </div>
        </article>

        {/* Second Row */}
        <div style={styles.analysisGrid}>
          {/* Impact Analysis */}
          <article style={styles.threatCard} className="threatCard">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleGroup}>
                <div style={styles.cardIcon}>💥</div>
                <h2 style={styles.cardTitle}>Impact Analysis</h2>
              </div>
              <span style={{...styles.severityBadge, background: '#ff0a3c'}}>DAMAGE</span>
            </div>
            <div style={styles.impactGrid}>
              <div style={styles.impactBox} className="impactBox">
                <span style={styles.impactIcon}>🔑</span>
                <div style={styles.impactLabel}>Stolen Banking<br/>Credentials</div>
              </div>
              <div style={styles.impactBox} className="impactBox">
                <span style={styles.impactIcon}>💸</span>
                <div style={styles.impactLabel}>Unauthorized<br/>Transactions</div>
              </div>
              <div style={styles.impactBox} className="impactBox">
                <span style={styles.impactIcon}>💲</span>
                <div style={styles.impactLabel}>Millions in<br/>Global Losses</div>
              </div>
            </div>
          </article>

          {/* Defense Matrix */}
          <article style={styles.threatCard} className="threatCard">
            <div style={styles.cardHeader}>
              <div style={styles.cardTitleGroup}>
                <div style={styles.cardIcon}>🛡</div>
                <h2 style={styles.cardTitle}>Defense Matrix</h2>
              </div>
              <span style={{...styles.severityBadge, background: '#ffd600', color: '#000000'}}>MITIGATION</span>
            </div>
            <div style={styles.defenseGrid}>
              <div style={styles.defenseItem} className="defenseItem">
                <div style={styles.defenseIcon}>📦</div>
                <div style={styles.defenseText}>Install trusted software only from verified sources</div>
              </div>
              <div style={styles.defenseItem} className="defenseItem">
                <div style={styles.defenseIcon}>🔒</div>
                <div style={styles.defenseText}>Use updated antivirus & firewall protection</div>
              </div>
              <div style={styles.defenseItem} className="defenseItem">
                <div style={styles.defenseIcon}>🔐</div>
                <div style={styles.defenseText}>Enable Multi-Factor Authentication (MFA)</div>
              </div>
              <div style={styles.defenseItem} className="defenseItem">
                <div style={styles.defenseIcon}>🔄</div>
                <div style={styles.defenseText}>Regular system & browser security updates</div>
              </div>
              <div style={styles.defenseItem} className="defenseItem">
                <div style={styles.defenseIcon}>📡</div>
                <div style={styles.defenseText}>Continuous network traffic monitoring</div>
              </div>
              <div style={styles.defenseItem} className="defenseItem">
                <div style={styles.defenseIcon}>💾</div>
                <div style={styles.defenseText}>Regular data backups and recovery plans</div>
              </div>
            </div>
          </article>
        </div>

        {/* User Protection Protocols */}
        <article style={{...styles.threatCard, ...styles.fullWidth}} className="threatCard">
          <div style={styles.cardHeader}>
            <div style={styles.cardTitleGroup}>
              <div style={styles.cardIcon}>👤</div>
              <h2 style={styles.cardTitle}>User Protection Protocols</h2>
            </div>
            <span style={{...styles.severityBadge, background: '#ffd600', color: '#000000'}}>BEST PRACTICES</span>
          </div>
          <ul style={styles.threatList} className="threatList">
            <li style={styles.threatListItem}>Avoid clicking on unknown or suspicious links in emails and messages</li>
            <li style={styles.threatListItem}>Never download cracked software or pirated applications from untrusted sources</li>
            <li style={styles.threatListItem}>Always verify email senders before opening attachments or clicking links</li>
            <li style={styles.threatListItem}>Backup important data regularly to secure external storage or cloud services</li>
            <li style={styles.threatListItem}>Keep security tools and antivirus software always active and updated</li>
            <li style={styles.threatListItem}>Use strong, unique passwords and enable two-factor authentication wherever possible</li>
            <li style={styles.threatListItem}>Regularly scan your system for malware and suspicious activity</li>
            <li style={styles.threatListItem}>Stay informed about the latest cybersecurity threats and attack vectors</li>
            <li style={styles.threatListItem}>Implement network segmentation to isolate critical systems</li>
            <li style={{...styles.threatListItem, borderBottom: 'none'}}>Conduct regular security awareness training for all users</li>
          </ul>
        </article>
      </main>

      {/* Command Footer */}
      <footer style={styles.commandFooter}>
        <p style={styles.footerWarning} className="footerWarning">
          Trojan horse malware is not just a technical problem — it is a human awareness problem. 
          Stay vigilant. Stay informed. Stay secure. The threat is real. The defense is you.
        </p>
      </footer>
    </>
  )
}
