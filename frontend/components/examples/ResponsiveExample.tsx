/**
 * Responsive Example Component
 * Demonstrates Phase 1 mobile responsive hooks
 * 
 * This is an example/demo component showing how to use the new hooks.
 * Remove this file once you've integrated the hooks into real components.
 */

'use client';

import { useResponsive, useTouchDevice, useConnectionAware } from '@/lib/hooks';
import { getDeviceInfo } from '@/lib/utils';

export default function ResponsiveExample() {
  // Responsive breakpoint detection
  const { 
    isMobile, 
    isTablet, 
    isDesktop, 
    breakpoint, 
    width,
    isAbove,
  } = useResponsive();

  // Touch device detection
  const { 
    isTouch, 
    canHover, 
    isCoarsePointer, 
    maxTouchPoints 
  } = useTouchDevice();

  // Connection-aware loading
  const { 
    effectiveType, 
    isSlowConnection, 
    isFastConnection,
    getVideoQuality,
    getPreloadCount,
  } = useConnectionAware();

  const videoQuality = getVideoQuality();
  const preloadCount = getPreloadCount();

  return (
    <div style={{ 
      padding: 'var(--space-2xl)', 
      maxWidth: '800px', 
      margin: '0 auto',
      fontFamily: 'var(--font-inter)',
    }}>
      <h1 className="h1-fluid" style={{ marginBottom: 'var(--space-xl)' }}>
        Phase 1 Responsive Hooks Demo
      </h1>

      {/* Responsive Breakpoints */}
      <section style={{ 
        marginBottom: 'var(--space-2xl)',
        padding: 'var(--space-lg)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
      }}>
        <h2 className="h2-fluid" style={{ marginBottom: 'var(--space-md)' }}>
          📱 Responsive Breakpoints
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          <p><strong>Window Width:</strong> {width}px</p>
          <p><strong>Current Breakpoint:</strong> {breakpoint}</p>
          <p><strong>Is Mobile:</strong> {isMobile ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Is Tablet:</strong> {isTablet ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Is Desktop:</strong> {isDesktop ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Is Above MD (768px):</strong> {isAbove('md') ? '✅ Yes' : '❌ No'}</p>
        </div>
      </section>

      {/* Touch Device Detection */}
      <section style={{ 
        marginBottom: 'var(--space-2xl)',
        padding: 'var(--space-lg)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
      }}>
        <h2 className="h2-fluid" style={{ marginBottom: 'var(--space-md)' }}>
          👆 Touch Device Detection
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          <p><strong>Is Touch Device:</strong> {isTouch ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Can Hover:</strong> {canHover ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Coarse Pointer:</strong> {isCoarsePointer ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Max Touch Points:</strong> {maxTouchPoints}</p>
          <p style={{ 
            marginTop: 'var(--space-md)', 
            padding: 'var(--space-md)',
            background: 'var(--color-bg-primary)',
            borderRadius: 'var(--radius-sm)',
            fontSize: 'var(--font-size-body-sm)',
          }}>
            💡 <strong>Recommendation:</strong> {isTouch 
              ? 'Use tap interactions instead of hover' 
              : 'Hover interactions are available'}
          </p>
        </div>
      </section>

      {/* Connection Quality */}
      <section style={{ 
        marginBottom: 'var(--space-2xl)',
        padding: 'var(--space-lg)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
      }}>
        <h2 className="h2-fluid" style={{ marginBottom: 'var(--space-md)' }}>
          🌐 Connection Quality
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          <p><strong>Effective Type:</strong> {effectiveType.toUpperCase()}</p>
          <p><strong>Is Slow Connection:</strong> {isSlowConnection ? '⚠️ Yes' : '✅ No'}</p>
          <p><strong>Is Fast Connection:</strong> {isFastConnection ? '✅ Yes' : '❌ No'}</p>
          <p><strong>Recommended Video Quality:</strong> {videoQuality.toUpperCase()}</p>
          <p><strong>Videos to Preload:</strong> {preloadCount}</p>
          <p style={{ 
            marginTop: 'var(--space-md)', 
            padding: 'var(--space-md)',
            background: isSlowConnection 
              ? 'rgba(228, 87, 46, 0.1)' 
              : 'rgba(34, 197, 94, 0.1)',
            borderRadius: 'var(--radius-sm)',
            fontSize: 'var(--font-size-body-sm)',
            borderLeft: `4px solid ${isSlowConnection ? 'var(--color-accent-primary)' : '#22c55e'}`,
          }}>
            💡 <strong>Loading Strategy:</strong> {isSlowConnection 
              ? 'Using low quality videos and reduced preloading for better performance' 
              : 'Using high quality videos with optimized preloading'}
          </p>
        </div>
      </section>

      {/* Fluid Typography Demo */}
      <section style={{ 
        marginBottom: 'var(--space-2xl)',
        padding: 'var(--space-lg)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
      }}>
        <h2 className="h2-fluid" style={{ marginBottom: 'var(--space-md)' }}>
          ✍️ Fluid Typography Demo
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          <p className="display-fluid">Display Fluid</p>
          <p className="h1-fluid">H1 Fluid</p>
          <p className="h2-fluid">H2 Fluid</p>
          <p className="h3-fluid">H3 Fluid</p>
          <p className="body-lg-fluid">Body Large Fluid</p>
          <p className="body-fluid">Body Fluid (Default)</p>
          <p style={{ fontSize: 'var(--font-size-body-sm)', color: 'var(--color-text-secondary)' }}>
            Resize your browser window to see typography scale automatically
          </p>
        </div>
      </section>

      {/* Device Info (Debug) */}
      <section style={{ 
        padding: 'var(--space-lg)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-md)',
      }}>
        <h2 className="h2-fluid" style={{ marginBottom: 'var(--space-md)' }}>
          🔍 Device Info (Debug)
        </h2>
        <button
          onClick={() => {
            const info = getDeviceInfo();
            console.group('📱 Device Information');
            Object.entries(info).forEach(([key, value]) => {
              console.log(`${key}:`, value);
            });
            console.groupEnd();
            alert('Device info logged to console! Open DevTools to see details.');
          }}
          style={{
            padding: '12px 24px',
            background: 'var(--gradient-button-primary)',
            color: 'var(--color-text-primary)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-body)',
            fontWeight: 600,
            letterSpacing: 'var(--letter-spacing-button)',
            cursor: 'pointer',
            textTransform: 'uppercase',
            transition: 'all var(--transition-standard)',
          }}
          onMouseEnter={(e) => {
            if (canHover) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-accent)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Log Device Info to Console
        </button>
        <p style={{ 
          marginTop: 'var(--space-md)', 
          fontSize: 'var(--font-size-body-sm)',
          color: 'var(--color-text-secondary)',
        }}>
          Click the button to see comprehensive device information in the browser console
        </p>
      </section>

      {/* Instructions */}
      <section style={{ 
        marginTop: 'var(--space-2xl)',
        padding: 'var(--space-lg)',
        background: 'rgba(228, 87, 46, 0.05)',
        borderRadius: 'var(--radius-md)',
        borderLeft: '4px solid var(--color-accent-primary)',
      }}>
        <h3 className="h3-fluid" style={{ marginBottom: 'var(--space-md)' }}>
          📚 Next Steps
        </h3>
        <ol style={{ 
          paddingLeft: 'var(--space-lg)', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 'var(--space-sm)',
          fontSize: 'var(--font-size-body-sm)',
        }}>
          <li>Review this demo to understand how the hooks work</li>
          <li>Check the documentation in <code>frontend/lib/hooks/README.md</code></li>
          <li>Integrate these hooks into your components (Hero, VideoRow, VideoTile, etc.)</li>
          <li>Test on real devices (mobile, tablet, desktop)</li>
          <li>Proceed to Phase 2: Hero Section optimization</li>
          <li>Delete this demo component when done</li>
        </ol>
      </section>
    </div>
  );
}

