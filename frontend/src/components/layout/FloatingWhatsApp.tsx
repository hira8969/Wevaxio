import React from 'react';
import { useSite } from '@/context/SiteContext';

export function FloatingWhatsApp() {
  const { getWhatsAppUrl } = useSite();

  return (
    <a
      href={getWhatsAppUrl('Hello WEVAXIO, I would like to discuss a project.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WEVAXIO on WhatsApp"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: '#25D366',
        borderRadius: '50px',
        padding: '12px 20px 12px 14px',
        textDecoration: 'none',
        boxShadow: '0 6px 24px rgba(37,211,102,0.5), 0 2px 8px rgba(0,0,0,0.15)',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.backgroundColor = '#1DA851';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 10px 30px rgba(37,211,102,0.65), 0 4px 12px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.backgroundColor = '#25D366';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(37,211,102,0.5), 0 2px 8px rgba(0,0,0,0.15)';
      }}
    >
      {/* Ping ring behind icon */}
      <span style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Animated outer ring */}
        <span
          style={{
            position: 'absolute',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            backgroundColor: 'rgba(37,211,102,0.3)',
            animation: 'wa-ping 1.8s cubic-bezier(0,0,0.2,1) infinite',
          }}
        />
        {/* Green circle background for icon */}
        <span
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#128C7E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2)',
          }}
        >
          {/* Official WhatsApp Logo SVG */}
          <svg
            viewBox="0 0 48 48"
            width="24"
            height="24"
            fill="none"
            aria-hidden="true"
          >
            <path
              fill="#fff"
              d="M24 4C12.954 4 4 12.954 4 24c0 3.52.922 6.83 2.54 9.698L4 44l10.573-2.502A19.9 19.9 0 0 0 24 44c11.046 0 20-8.954 20-20S35.046 4 24 4Z"
            />
            <path
              fill="#25D366"
              d="M24 7c-9.389 0-17 7.611-17 17 0 3.146.856 6.09 2.348 8.627L7.5 40.5l8.137-2.13A16.945 16.945 0 0 0 24 41c9.389 0 17-7.611 17-17S33.389 7 24 7Z"
            />
            <path
              fill="#fff"
              fillRule="evenodd"
              d="M31.78 27.52c-.38-.19-2.24-1.1-2.587-1.228-.347-.126-.6-.19-.853.19-.253.38-.98 1.228-1.2 1.482-.22.253-.44.284-.82.095-.38-.19-1.604-.59-3.055-1.882-1.129-1.006-1.891-2.248-2.113-2.628-.22-.38-.023-.585.165-.774.17-.17.38-.443.57-.664.19-.22.253-.38.38-.633.127-.253.063-.475-.031-.664-.095-.19-.853-2.054-1.168-2.812-.308-.738-.62-.638-.853-.65l-.727-.012c-.253 0-.663.095-.1.475-.347.38-1.3 1.27-1.3 3.095 0 1.825 1.33 3.588 1.52 3.84.19.253 2.618 3.995 6.342 5.605.886.382 1.578.61 2.117.78.889.283 1.699.243 2.338.147.713-.107 2.197-.897 2.508-1.763.31-.866.31-1.608.217-1.763-.09-.157-.347-.253-.727-.443Z"
              clipRule="evenodd"
            />
          </svg>
        </span>
        {/* Online green dot */}
        <span
          style={{
            position: 'absolute',
            top: '0px',
            right: '-1px',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: '#00e676',
            border: '2px solid #25D366',
          }}
        />
      </span>

      {/* Text label */}
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Chat on
        </span>
        <span style={{ color: '#fff', fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em' }}>
          WhatsApp
        </span>
      </span>

      {/* Keyframe style injected */}
      <style>{`
        @keyframes wa-ping {
          0% { transform: scale(0.8); opacity: 0.8; }
          70% { transform: scale(1.4); opacity: 0; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        @media (max-width: 480px) {
          a[aria-label="Chat with WEVAXIO on WhatsApp"] span:last-child {
            display: none;
          }
        }
      `}</style>
    </a>
  );
}
