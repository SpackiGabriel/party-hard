import { Component, lazy, Suspense, useSyncExternalStore, type ReactNode } from "react";

const Experience = lazy(() => import("./scene/Experience"));
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => {
    media.removeEventListener("change", callback);
  };
}

function getReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

function Fallback() {
  return <div className="scene-fallback" aria-hidden="true" />;
}

class SceneBoundary extends Component<{ readonly children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

export default function App() {
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, () => true);

  return (
    <main className="landing">
      <div className="scene" aria-hidden="true">
        <Fallback />
        {!reducedMotion && (
          <SceneBoundary>
            <Suspense fallback={null}>
              <Experience />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      <header className="intro">
        <p className="eyebrow">Protótipo técnico</p>
        <h1>Party Hard</h1>
        <p>Base experimental da experiência. Direção artística em aberto.</p>
      </header>
    </main>
  );
}
