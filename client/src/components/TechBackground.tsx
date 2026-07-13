"use client";

export default function TechBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Particle Background Effect */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              background: i % 3 === 0 ? '#6C63FF' : i % 3 === 1 ? '#00D4FF' : '#8B5CF6',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
              animation: `pulse-glow ${Math.random() * 4 + 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* 3D Floating Code Cubes */}
      <div className="floating-shape float-3d" style={{ top: '10%', left: '8%', opacity: 0.2 }}>
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <rect x="20" y="20" width="80" height="80" rx="16" stroke="url(#cube-grad1)" strokeWidth="3"/>
          <rect x="30" y="30" width="60" height="60" rx="12" stroke="url(#cube-grad1)" strokeWidth="2" opacity="0.6"/>
          <text x="60" y="68" textAnchor="middle" fill="#6C63FF" fontSize="32" fontFamily="JetBrains Mono" fontWeight="bold" opacity="0.8">
            {'</>'}
          </text>
          <defs>
            <linearGradient id="cube-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF"/>
              <stop offset="50%" stopColor="#8B5CF6"/>
              <stop offset="100%" stopColor="#00D4FF"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Certificate */}
      <div className="floating-shape float-3d parallax" style={{ top: '15%', right: '10%', opacity: 0.18, animationDelay: '2s' }}>
        <svg width="100" height="130" viewBox="0 0 100 130" fill="none">
          <rect x="10" y="10" width="80" height="100" rx="8" stroke="url(#cert-grad)" strokeWidth="2.5" fill="url(#cert-fill)"/>
          <circle cx="50" cy="45" r="20" stroke="#00D4FF" strokeWidth="2" fill="none"/>
          <path d="M42 45L48 51L58 39" stroke="#6C63FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="25" y1="75" x2="75" y2="75" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6"/>
          <line x1="25" y1="82" x2="65" y2="82" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.4"/>
          <line x1="25" y1="89" x2="70" y2="89" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.4"/>
          <defs>
            <linearGradient id="cert-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF"/>
              <stop offset="100%" stopColor="#00D4FF"/>
            </linearGradient>
            <linearGradient id="cert-fill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.05"/>
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.02"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Developer Avatar */}
      <div className="floating-shape float-3d" style={{ top: '65%', left: '5%', opacity: 0.15, animationDelay: '4s' }}>
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
          <circle cx="45" cy="30" r="18" stroke="url(#avatar-grad)" strokeWidth="2.5" fill="url(#avatar-fill)"/>
          <path d="M15 75C15 60 28 50 45 50C62 50 75 60 75 75" stroke="url(#avatar-grad)" strokeWidth="2.5" fill="url(#avatar-fill)"/>
          <circle cx="38" cy="27" r="2" fill="#00D4FF"/>
          <circle cx="52" cy="27" r="2" fill="#00D4FF"/>
          <path d="M40 35C40 35 42 38 45 38C48 38 50 35 50 35" stroke="#6C63FF" strokeWidth="1.5" strokeLinecap="round"/>
          <defs>
            <linearGradient id="avatar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF"/>
              <stop offset="100%" stopColor="#00D4FF"/>
            </linearGradient>
            <linearGradient id="avatar-fill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.1"/>
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.05"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3D Hexagon with Code */}
      <div className="floating-shape float-3d rotate" style={{ top: '70%', right: '15%', opacity: 0.16, animationDelay: '3s' }}>
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
          <polygon points="55,8 97,30 97,70 55,92 13,70 13,30" stroke="#8B5CF6" strokeWidth="3" fill="none"/>
          <polygon points="55,22 83,36 83,64 55,78 27,64 27,36" stroke="#00D4FF" strokeWidth="2" fill="none" opacity="0.6"/>
          <text x="55" y="60" textAnchor="middle" fill="#6C63FF" fontSize="24" fontFamily="JetBrains Mono" opacity="0.7">
            {'{}'}
          </text>
        </svg>
      </div>

      {/* Advanced Coding Symbols with Electric Glow */}
      <div className="floating-shape slow" style={{ top: '8%', left: '75%', opacity: 0.12, fontFamily: 'JetBrains Mono, monospace', fontSize: '56px', color: '#6C63FF', textShadow: '0 0 25px rgba(108,99,255,0.5)' }}>
        {'</>'}
      </div>

      <div className="floating-shape medium" style={{ top: '75%', right: '8%', opacity: 0.12, fontFamily: 'JetBrains Mono, monospace', fontSize: '48px', color: '#00D4FF', textShadow: '0 0 25px rgba(0,212,255,0.5)' }}>
        {'{ }'}
      </div>

      <div className="floating-shape fast" style={{ top: '38%', left: '12%', opacity: 0.1, fontFamily: 'JetBrains Mono, monospace', fontSize: '42px', color: '#8B5CF6', textShadow: '0 0 20px rgba(139,92,246,0.5)' }}>
        {'() =>'}
      </div>

      <div className="floating-shape slow" style={{ top: '88%', left: '42%', opacity: 0.09, fontFamily: 'JetBrains Mono, monospace', fontSize: '36px', color: '#06B6D4', textShadow: '0 0 18px rgba(6,182,212,0.4)' }}>
        {'async/await'}
      </div>

      {/* Cloud Infrastructure with Neural Connections */}
      <div className="floating-shape float-3d parallax" style={{ top: '25%', right: '25%', opacity: 0.15, animationDelay: '1.5s' }}>
        <svg width="140" height="100" viewBox="0 0 140 100" fill="none">
          <path d="M40 75C18 75 0 57 0 35C0 20 11 8 25 6C28 -4 37 -10 48 -10C57 -10 65 -5 70 2C72 1 74 1 76 1C88 1 98 11 98 23C98 24 98 25 97 26C106 29 112 37 112 47C112 59 102 68 90 68H40Z" 
                fill="url(#cloud-neural-grad)" opacity="0.3"/>
          <circle cx="30" cy="40" r="4" fill="#6C63FF" opacity="0.8"/>
          <circle cx="60" cy="35" r="4" fill="#00D4FF" opacity="0.8"/>
          <circle cx="90" cy="43" r="4" fill="#8B5CF6" opacity="0.8"/>
          <circle cx="45" cy="55" r="3" fill="#06B6D4" opacity="0.7"/>
          <circle cx="75" cy="52" r="3" fill="#6C63FF" opacity="0.7"/>
          <line x1="30" y1="40" x2="60" y2="35" stroke="#6C63FF" strokeWidth="1.5" opacity="0.6"/>
          <line x1="60" y1="35" x2="90" y2="43" stroke="#00D4FF" strokeWidth="1.5" opacity="0.6"/>
          <line x1="30" y1="40" x2="45" y2="55" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.5"/>
          <line x1="60" y1="35" x2="75" y2="52" stroke="#06B6D4" strokeWidth="1.5" opacity="0.5"/>
          <line x1="90" y1="43" x2="75" y2="52" stroke="#6C63FF" strokeWidth="1.5" opacity="0.5"/>
          <defs>
            <linearGradient id="cloud-neural-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF"/>
              <stop offset="50%" stopColor="#8B5CF6"/>
              <stop offset="100%" stopColor="#00D4FF"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Modern Data Visualization with Charts */}
      <div className="floating-shape medium" style={{ top: '80%', left: '25%', opacity: 0.13 }}>
        <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
          <rect x="5" y="50" width="16" height="25" rx="4" fill="url(#chart-grad1)" opacity="0.6"/>
          <rect x="26" y="38" width="16" height="37" rx="4" fill="url(#chart-grad1)" opacity="0.7"/>
          <rect x="47" y="28" width="16" height="47" rx="4" fill="url(#chart-grad2)" opacity="0.6"/>
          <rect x="68" y="33" width="16" height="42" rx="4" fill="url(#chart-grad2)" opacity="0.7"/>
          <rect x="89" y="22" width="16" height="53" rx="4" fill="url(#chart-grad1)" opacity="0.8"/>
          <path d="M13 47L34 35L55 25L76 30L97 19" stroke="#6C63FF" strokeWidth="2.5" fill="none" opacity="0.7" strokeLinecap="round"/>
          <circle cx="13" cy="47" r="3" fill="#6C63FF"/>
          <circle cx="34" cy="35" r="3" fill="#8B5CF6"/>
          <circle cx="55" cy="25" r="3" fill="#00D4FF"/>
          <circle cx="76" cy="30" r="3" fill="#06B6D4"/>
          <circle cx="97" cy="19" r="3" fill="#6C63FF"/>
          <defs>
            <linearGradient id="chart-grad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF"/>
              <stop offset="100%" stopColor="#00D4FF"/>
            </linearGradient>
            <linearGradient id="chart-grad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6"/>
              <stop offset="100%" stopColor="#6C63FF"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Cybersecurity Digital Shield with Glow */}
      <div className="floating-shape slow" style={{ top: '45%', right: '5%', opacity: 0.13 }}>
        <svg width="100" height="110" viewBox="0 0 100 110" fill="none" className="cinematic-glow">
          <path d="M50 10L90 28V60C90 84 73 102 50 107C27 102 10 84 10 60V28L50 10Z" 
                stroke="url(#shield-neural-grad)" strokeWidth="3" fill="url(#shield-neural-fill)" opacity="0.3"/>
          <path d="M50 22L78 36V60C78 77 66 90 50 95C34 90 22 77 22 60V36L50 22Z" 
                stroke="#6C63FF" strokeWidth="2" fill="none" opacity="0.4"/>
          <path d="M35 55L46 66L67 42" stroke="#00D4FF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
          <circle cx="50" cy="55" r="40" stroke="#8B5CF6" strokeWidth="1.5" fill="none" opacity="0.3"/>
          <circle cx="50" cy="55" r="45" stroke="#06B6D4" strokeWidth="1" fill="none" opacity="0.2"/>
          <defs>
            <linearGradient id="shield-neural-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF"/>
              <stop offset="50%" stopColor="#8B5CF6"/>
              <stop offset="100%" stopColor="#00D4FF"/>
            </linearGradient>
            <linearGradient id="shield-neural-fill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.15"/>
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.08"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Advanced Multi-Layer AI Neural Networks */}
      <svg className="neural-connection" style={{ top: '30%', left: '32%', opacity: 0.2 }} width="280" height="280" viewBox="0 0 280 280" fill="none">
        {/* Layer 1 - Input */}
        <circle cx="60" cy="60" r="8" fill="#6C63FF"/>
        <circle cx="60" cy="140" r="8" fill="#00D4FF"/>
        <circle cx="60" cy="220" r="8" fill="#8B5CF6"/>
        
        {/* Layer 2 - Hidden 1 */}
        <circle cx="140" cy="80" r="8" fill="#00D4FF"/>
        <circle cx="140" cy="140" r="8" fill="#6C63FF"/>
        <circle cx="140" cy="200" r="8" fill="#06B6D4"/>
        
        {/* Layer 3 - Hidden 2 */}
        <circle cx="220" cy="100" r="8" fill="#8B5CF6"/>
        <circle cx="220" cy="160" r="8" fill="#6C63FF"/>
        
        {/* Connections - Layer 1 to 2 */}
        <line x1="60" y1="60" x2="140" y2="80" stroke="#6C63FF" strokeWidth="2" opacity="0.6"/>
        <line x1="60" y1="60" x2="140" y2="140" stroke="#6C63FF" strokeWidth="2" opacity="0.6"/>
        <line x1="60" y1="140" x2="140" y2="80" stroke="#00D4FF" strokeWidth="2" opacity="0.6"/>
        <line x1="60" y1="140" x2="140" y2="140" stroke="#00D4FF" strokeWidth="2" opacity="0.6"/>
        <line x1="60" y1="140" x2="140" y2="200" stroke="#00D4FF" strokeWidth="2" opacity="0.6"/>
        <line x1="60" y1="220" x2="140" y2="140" stroke="#8B5CF6" strokeWidth="2" opacity="0.6"/>
        <line x1="60" y1="220" x2="140" y2="200" stroke="#8B5CF6" strokeWidth="2" opacity="0.6"/>
        
        {/* Connections - Layer 2 to 3 */}
        <line x1="140" y1="80" x2="220" y2="100" stroke="#00D4FF" strokeWidth="2" opacity="0.6"/>
        <line x1="140" y1="80" x2="220" y2="160" stroke="#00D4FF" strokeWidth="2" opacity="0.6"/>
        <line x1="140" y1="140" x2="220" y2="100" stroke="#6C63FF" strokeWidth="2" opacity="0.6"/>
        <line x1="140" y1="140" x2="220" y2="160" stroke="#6C63FF" strokeWidth="2" opacity="0.6"/>
        <line x1="140" y1="200" x2="220" y2="160" stroke="#06B6D4" strokeWidth="2" opacity="0.6"/>
      </svg>

      {/* Secondary Neural Network */}
      <svg className="neural-connection" style={{ top: '60%', left: '60%', opacity: 0.17, animationDelay: '2.5s' }} width="250" height="250" viewBox="0 0 250 250" fill="none">
        <circle cx="50" cy="50" r="7" fill="#00D4FF"/>
        <circle cx="50" cy="125" r="7" fill="#6C63FF"/>
        <circle cx="50" cy="200" r="7" fill="#8B5CF6"/>
        <circle cx="125" cy="75" r="7" fill="#8B5CF6"/>
        <circle cx="125" cy="150" r="7" fill="#00D4FF"/>
        <circle cx="200" cy="100" r="7" fill="#6C63FF"/>
        <circle cx="200" cy="175" r="7" fill="#06B6D4"/>
        
        <line x1="50" y1="50" x2="125" y2="75" stroke="#00D4FF" strokeWidth="2" opacity="0.5"/>
        <line x1="50" y1="50" x2="125" y2="150" stroke="#00D4FF" strokeWidth="2" opacity="0.5"/>
        <line x1="50" y1="125" x2="125" y2="75" stroke="#6C63FF" strokeWidth="2" opacity="0.5"/>
        <line x1="50" y1="125" x2="125" y2="150" stroke="#6C63FF" strokeWidth="2" opacity="0.5"/>
        <line x1="50" y1="200" x2="125" y2="150" stroke="#8B5CF6" strokeWidth="2" opacity="0.5"/>
        <line x1="125" y1="75" x2="200" y2="100" stroke="#8B5CF6" strokeWidth="2" opacity="0.5"/>
        <line x1="125" y1="75" x2="200" y2="175" stroke="#8B5CF6" strokeWidth="2" opacity="0.5"/>
        <line x1="125" y1="150" x2="200" y2="100" stroke="#00D4FF" strokeWidth="2" opacity="0.5"/>
        <line x1="125" y1="150" x2="200" y2="175" stroke="#00D4FF" strokeWidth="2" opacity="0.5"/>
      </svg>

      {/* Premium Glowing Orbs with Multi-Layer Gradients */}
      <div className="glowing-orb" style={{ 
        top: '15%', 
        left: '40%', 
        width: '400px', 
        height: '400px',
        background: 'radial-gradient(circle, rgba(108,99,255,0.15) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)',
        animationDelay: '1s'
      }} />

      <div className="glowing-orb" style={{ 
        top: '65%', 
        left: '68%', 
        width: '350px', 
        height: '350px',
        background: 'radial-gradient(circle, rgba(0,212,255,0.15) 0%, rgba(108,99,255,0.08) 40%, transparent 70%)',
        animationDelay: '3s'
      }} />

      <div className="glowing-orb" style={{ 
        top: '42%', 
        left: '18%', 
        width: '300px', 
        height: '300px',
        background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(6,182,212,0.06) 40%, transparent 70%)',
        animationDelay: '5s'
      }} />

      {/* AI/ML Advanced Mathematical Symbols */}
      <div className="floating-shape medium" style={{ top: '85%', left: '55%', opacity: 0.1, fontFamily: 'JetBrains Mono, monospace', fontSize: '40px', color: '#6C63FF', textShadow: '0 0 20px rgba(108,99,255,0.4)' }}>
        {'∑ f(x)'}
      </div>

      <div className="floating-shape slow" style={{ top: '35%', left: '90%', opacity: 0.1, fontFamily: 'JetBrains Mono, monospace', fontSize: '36px', color: '#00D4FF', textShadow: '0 0 20px rgba(0,212,255,0.4)' }}>
        {'∇'}
      </div>

      <div className="floating-shape fast" style={{ top: '52%', left: '78%', opacity: 0.09, fontFamily: 'JetBrains Mono, monospace', fontSize: '34px', color: '#8B5CF6', textShadow: '0 0 18px rgba(139,92,246,0.4)' }}>
        {'θ, λ'}
      </div>

      <div className="floating-shape medium" style={{ top: '22%', left: '52%', opacity: 0.08, fontFamily: 'JetBrains Mono, monospace', fontSize: '32px', color: '#06B6D4', textShadow: '0 0 15px rgba(6,182,212,0.3)' }}>
        {'σ(x)'}
      </div>

      <div className="floating-shape slow" style={{ top: '68%', left: '42%', opacity: 0.08, fontFamily: 'JetBrains Mono, monospace', fontSize: '30px', color: '#6C63FF' }}>
        {'∂/∂x'}
      </div>
    </div>
  );
}
