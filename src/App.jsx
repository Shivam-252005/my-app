import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaBell,
  FaEnvelope,
  FaHouse,
  FaInstagram,
  FaRegUser,
  FaWandMagicSparkles,
  FaYoutube,
} from "react-icons/fa6";
import loginBackgroundVideo from "./assets/login_background.mp4";
import spaceTraverseVideo from "./assets/space_traverse.mp4";
import welcomePlayerImage from "./assets/welcome_player.png";
import "./App.css";

const APP_WINDOW_KEY = "player-app-window";

const {
  section: MotionSection,
  div: MotionDiv,
  img: MotionImg,
  video: MotionVideo,
  article: MotionArticle,
} = motion;

const features = [
  { title: "Mission Board", value: "12 Active", detail: "Daily objectives and timed events are ready." },
  { title: "Squad Status", value: "Online", detail: "Your crew is synced and waiting in the lobby." },
  { title: "Rank Progress", value: "84%", detail: "One final push unlocks the next elite tier." },
];

const loadout = [
  "Neon control room atmosphere",
  "Fast hover interactions",
  "Responsive mobile-first layout",
];

export default function App() {
  const [appWindow, setAppWindow] = useState(() => {
    if (typeof window === "undefined") return "intro";
    return window.localStorage.getItem(APP_WINDOW_KEY) === "dashboard" ? "dashboard" : "intro";
  });
  const [showWarpVideo, setShowWarpVideo] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(APP_WINDOW_KEY, appWindow);
  }, [appWindow]);

  return (
    <main className="player-app">
      {appWindow !== "dashboard" && (
        <BackgroundVideo
          className="app-background-video app-background-video-warp"
          src={spaceTraverseVideo}
          visible={showWarpVideo}
        />
      )}
      <AnimatePresence mode="sync">
        {appWindow === "intro" || appWindow === "warping" ? (
          <EntryScreen
            key="entry"
            shouldWarp={appWindow === "warping"}
            onWarpStart={() => {
              setShowWarpVideo(true);
              setAppWindow("warping");
            }}
            onEnter={() => setAppWindow("login")}
          />
        ) : appWindow === "login" ? (
          <LoginScreen
            key="login"
            onRevealComplete={() => {
              setShowWarpVideo(false);
            }}
            onLogin={() => {
              setShowWarpVideo(false);
              setAppWindow("dashboard");
            }}
          />
        ) : (
          <HomeScreen
            key="home"
            onReset={() => {
              setAppWindow("intro");
              setShowWarpVideo(false);
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function BackgroundVideo({ className, src, visible }) {
  return (
    <MotionVideo
      className={className}
      src={src}
      muted
      autoPlay
      loop
      playsInline
      initial={{ opacity: 0, scale: 1.24 }}
      animate={visible ? { opacity: 0.92, scale: 1 } : { opacity: 0, scale: 1.24 }}
      transition={{ duration: visible ? 0.7 : 0.35, ease: [0.22, 0.9, 0.2, 1] }}
    />
  );
}

function EntryScreen({ shouldWarp, onWarpStart, onEnter }) {
  const handleEnter = () => {
    if (shouldWarp) return;
    onWarpStart();
    window.setTimeout(() => {
      onEnter();
    }, 600);
  };

  return (
    <MotionSection
      className={`entry-screen${shouldWarp ? " is-warping" : ""}`}
      role="button"
      tabIndex={0}
      onClick={handleEnter}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleEnter();
        }
      }}
      initial={{ opacity: 0 }}
      animate={
        shouldWarp
          ? {
              opacity: 1,
              scale: 0.06,
              clipPath: "circle(0% at 50% 50%)",
              filter: "brightness(1.15)",
            }
          : {
              opacity: 1,
              scale: 1,
              clipPath: "circle(150% at 50% 50%)",
              filter: "brightness(1)",
            }
      }
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: shouldWarp ? 0.86 : 0.55, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="entry-grid" aria-hidden="true" />
      <div className="corner-stars" aria-hidden="true">
        <span className="corner-star corner-star-top-left" />
        <span className="corner-star corner-star-top-right" />
        <span className="corner-star corner-star-upper-left" />
        <span className="corner-star corner-star-upper-right" />
        <span className="corner-star corner-star-mid-left" />
        <span className="corner-star corner-star-mid-right" />
        <span className="corner-star corner-star-bottom-left" />
        <span className="corner-star corner-star-bottom-right" />
        <span className="corner-star corner-star-lower-left" />
        <span className="corner-star corner-star-lower-right" />
      </div>
      <MotionDiv
        className="entry-veil"
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={shouldWarp ? { opacity: 0.62 } : { opacity: 0.18 }}
        transition={{ duration: shouldWarp ? 0.82 : 1.25, ease: "easeOut" }}
      />
      <MotionDiv
        className="entry-slash entry-slash-primary"
        aria-hidden="true"
        initial={{ x: "-120%", y: "-30%", rotate: -18, opacity: 0 }}
        animate={{ x: "125%", y: "18%", rotate: -18, opacity: [0, 1, 0] }}
        transition={{ duration: 1.02, times: [0, 0.22, 1], ease: "easeOut" }}
      />
      <MotionDiv
        className="entry-slash entry-slash-secondary"
        aria-hidden="true"
        initial={{ x: "120%", y: "30%", rotate: 15, opacity: 0 }}
        animate={{ x: "-130%", y: "-15%", rotate: 15, opacity: [0, 0.9, 0] }}
        transition={{ delay: 0.28, duration: 0.98, times: [0, 0.24, 1], ease: "easeOut" }}
      />
      <MotionDiv
        className="entry-panel"
        initial={{ opacity: 0, y: 54, scale: 0.78 }}
        animate={
          shouldWarp
            ? { opacity: 0.28, y: 0, scale: 0.5, rotate: 0 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={
          shouldWarp
            ? { duration: 0.68, ease: [0.4, 0, 0.2, 1] }
            : { delay: 0.92, duration: 1.18, ease: [0.2, 0.9, 0.2, 1] }
        }
      >
        <MotionDiv
          className="entry-cosmos"
          aria-hidden="true"
          animate={shouldWarp ? { scale: 1.22, opacity: 0.08, rotate: 10 } : { scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="orbit orbit-one">
            <span className="star star-one" />
          </div>
          <div className="orbit orbit-two">
            <span className="star star-two" />
          </div>
          <div className="orbit orbit-three">
            <span className="star star-three" />
          </div>
          <div className="orbit orbit-four">
            <span className="star star-four" />
          </div>
          <div className="orbit orbit-five">
            <span className="star star-five" />
          </div>
        </MotionDiv>
        <MotionImg
          className="entry-logo"
          src={welcomePlayerImage}
          alt="Welcome Player"
          initial={{ scale: 0.72, opacity: 0, y: 46, filter: "blur(10px)" }}
          animate={
            shouldWarp
              ? { scale: 0.66, opacity: 0.18, y: 0, rotate: 0, filter: "brightness(1.2)" }
              : { scale: 1, opacity: 1, y: 0, filter: "blur(0px)" }
          }
          transition={
            shouldWarp
              ? { duration: 0.62, ease: [0.4, 0, 0.2, 1] }
              : { delay: 1.12, duration: 1.34, ease: [0.18, 0.88, 0.28, 1] }
          }
        />
      </MotionDiv>
    </MotionSection>
  );
}

function LoginScreen({ onLogin, onRevealComplete }) {
  const [showSignup, setShowSignup] = useState(false);

  return (
    <MotionSection
      className="login-screen"
      initial={{
        opacity: 1,
        scale: 0.06,
        clipPath: "circle(0% at 50% 50%)",
        filter: "brightness(1.15)",
      }}
      animate={{
        opacity: 1,
        scale: 1,
        clipPath: "circle(150% at 50% 50%)",
        filter: "brightness(1)",
      }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.86, ease: [0.4, 0, 0.2, 1] }}
      onAnimationComplete={() => {
        onRevealComplete();
      }}
    >
      <MotionVideo
        className="login-background-video"
        src={loginBackgroundVideo}
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
        initial={{ opacity: 0.42, scale: 1.08 }}
        animate={{ opacity: 0.86, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 0.9, 0.2, 1] }}
      />
      <div className="login-screen-overlay" aria-hidden="true" />
      <MotionDiv
        className="login-card-shell"
        initial={{ opacity: 1, y: 0, scale: 1 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0 }}
      >
        <div className={`login-card${showSignup ? " is-flipped" : ""}`}>
        <div className="login-card-face login-card-face-front">
          <div className="login-card-hud" aria-hidden="true">
            <span className="login-hud-corner login-hud-corner-top-left" />
            <span className="login-hud-corner login-hud-corner-top-right" />
            <span className="login-hud-corner login-hud-corner-bottom-left" />
            <span className="login-hud-corner login-hud-corner-bottom-right" />
            <span className="login-hud-stripe login-hud-stripe-top" />
            <span className="login-hud-stripe login-hud-stripe-bottom" />
          </div>
          <div className="login-heading">
            <p className="eyebrow">Player Access</p>
            <h2 className="login-title">Login</h2>
            <p className="login-copy">
              Enter your credentials to continue into the player dashboard.
            </p>
          </div>

          <form
            className="login-form"
            onSubmit={(event) => {
              event.preventDefault();
              onLogin();
            }}
          >
            <div className="login-field-row">
              <span className="login-field-icon login-field-icon-user" aria-hidden="true" />
              <label className="login-label">
                Email
                <input className="login-input" type="email" placeholder="Username" />
              </label>
            </div>

            <div className="login-field-row">
              <span className="login-field-icon login-field-icon-lock" aria-hidden="true" />
              <label className="login-label">
                Password
                <input className="login-input" type="password" placeholder="Password" />
              </label>
            </div>

            <div className="login-actions">
              <button type="submit" className="primary-button">
                Login
              </button>
            </div>

            <div className="login-switch">
              <span className="login-switch-line" aria-hidden="true" />
              <button
                type="button"
                className="login-switch-button"
                onClick={() => setShowSignup(true)}
              >
                Sign Up
              </button>
            </div>
          </form>
        </div>

        <div className="login-card-face login-card-face-back">
          <div className="login-card-hud" aria-hidden="true">
            <span className="login-hud-corner login-hud-corner-top-left" />
            <span className="login-hud-corner login-hud-corner-top-right" />
            <span className="login-hud-corner login-hud-corner-bottom-left" />
            <span className="login-hud-corner login-hud-corner-bottom-right" />
            <span className="login-hud-stripe login-hud-stripe-top" />
            <span className="login-hud-stripe login-hud-stripe-bottom" />
          </div>
          <div className="login-heading">
            <p className="eyebrow">New Player</p>
            <h2 className="login-title">Sign Up</h2>
            <p className="login-copy">
              Create your account to enter the player dashboard.
            </p>
          </div>

          <form
            className="login-form"
            onSubmit={(event) => {
              event.preventDefault();
              onLogin();
            }}
          >
            <div className="login-field-row">
              <span className="login-field-icon login-field-icon-user" aria-hidden="true" />
              <label className="login-label">
                Username
                <input className="login-input" type="text" placeholder="Player name" />
              </label>
            </div>

            <div className="login-field-row">
              <span className="login-field-icon login-field-icon-user" aria-hidden="true" />
              <label className="login-label">
                Email
                <input className="login-input" type="email" placeholder="Email address" />
              </label>
            </div>

            <div className="login-field-row">
              <span className="login-field-icon login-field-icon-lock" aria-hidden="true" />
              <label className="login-label">
                Password
                <input className="login-input" type="password" placeholder="Create password" />
              </label>
            </div>

            <div className="login-actions">
              <button type="submit" className="primary-button">
                Create Account
              </button>
            </div>

            <div className="login-switch">
              <span className="login-switch-line" aria-hidden="true" />
              <button
                type="button"
                className="login-switch-button"
                onClick={() => setShowSignup(false)}
              >
                Back To Login
              </button>
            </div>
          </form>
        </div>
        </div>
      </MotionDiv>
    </MotionSection>
  );
}

function HomeScreen({ onReset }) {
  return (
    <MotionSection
      className="home-screen"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.55 }}
    >
      <div className="home-backdrop home-backdrop-left" aria-hidden="true" />
      <div className="home-backdrop home-backdrop-right" aria-hidden="true" />
      <div className="home-frame container">
        <div className="hex-border">
          <div className="hex-cluster hex-cluster-top-left" aria-label="Quick links">
            <button type="button" className="hex-action hex-action-home" onClick={onReset} aria-label="Back to entry">
              <span className="hex-action-icon" aria-hidden="true">
                <FaHouse />
              </span>
            </button>
            <a className="hex-action hex-action-instagram" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <span className="hex-action-icon" aria-hidden="true">
                <FaInstagram />
              </span>
            </a>
            <a className="hex-action hex-action-youtube" href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <span className="hex-action-icon" aria-hidden="true">
                <FaYoutube />
              </span>
            </a>
            <a className="hex-action hex-action-contact" href="mailto:contact@example.com" aria-label="Contact">
              <span className="hex-action-icon" aria-hidden="true">
                <FaEnvelope />
              </span>
            </a>
            <a className="hex-action hex-action-notification" href="#notifications" aria-label="Notifications">
              <span className="hex-action-icon" aria-hidden="true">
                <FaBell />
              </span>
            </a>
            <a className="hex-action hex-action-skills" href="#skills" aria-label="Skills">
              <span className="hex-action-icon" aria-hidden="true">
                <FaWandMagicSparkles />
              </span>
            </a>
            <a className="hex-action hex-action-profile" href="#profile" aria-label="Profile">
              <span className="hex-action-icon" aria-hidden="true">
                <FaRegUser />
              </span>
            </a>
          </div>
          <div className="hex-cluster hex-cluster-bottom-right" aria-hidden="true">
            <button type="button" className="hex-node hex-node-btn b1" aria-label="Action 1" />
            <button type="button" className="hex-node hex-node-btn b2" aria-label="Action 2" />
            <button type="button" className="hex-node hex-node-btn b3" aria-label="Action 3" />
            <button type="button" className="hex-node hex-node-btn b7" aria-label="Action 7" />
            <button type="button" className="hex-node hex-node-btn b8" aria-label="Action 8" />
            <button type="button" className="hex-node hex-node-btn b9" aria-label="Action 9" />
            <button type="button" className="hex-node hex-node-btn b4" aria-label="Action 4" />
            <button type="button" className="hex-node hex-node-btn b5" aria-label="Action 5" />
            <button type="button" className="hex-node hex-node-btn b6" aria-label="Action 6" />
          </div>
          <div className="hex-cluster hex-cluster-bottom-left" aria-hidden="true">
            <button type="button" className="hex-node hex-node-btn l1" aria-label="Left action 1" />
            <button type="button" className="hex-node hex-node-btn l2" aria-label="Left action 2" />
            <button type="button" className="hex-node hex-node-btn l3" aria-label="Left action 3" />
            <button type="button" className="hex-node hex-node-btn l7" aria-label="Left action 7" />
            <button type="button" className="hex-node hex-node-btn l8" aria-label="Left action 8" />
            <button type="button" className="hex-node hex-node-btn l9" aria-label="Left action 9" />
            <button type="button" className="hex-node hex-node-btn l4" aria-label="Left action 4" />
            <button type="button" className="hex-node hex-node-btn l5" aria-label="Left action 5" />
            <button type="button" className="hex-node hex-node-btn l6" aria-label="Left action 6" />
          </div>
          <div className="home-frame-content content">
          <header className="topbar">
            <div>
              <p className="eyebrow">Player One Interface</p>
              <h2 className="brand">Arcade Nexus</h2>
            </div>
          </header>

          <section className="hero-card">
            <div className="hero-copy">
              <p className="eyebrow">Live Lobby</p>
              <h1>WELCOME PLAYER</h1>
              <p className="hero-text">
                Your station is online. Missions are loaded, visuals are primed, and the
                interface is ready for launch across desktop and mobile.
              </p>
              <div className="hero-actions">
                <button type="button" className="primary-button">
                  Launch Mission
                </button>
                <button type="button" className="secondary-button">
                  View Profile
                </button>
              </div>
            </div>

            <MotionDiv
              className="status-orb"
              animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <span>Ready</span>
            </MotionDiv>
          </section>

          <section className="stats-grid">
            {features.map((item, index) => (
              <MotionArticle
                key={item.title}
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.08 }}
              >
                <p className="stat-title">{item.title}</p>
                <strong className="stat-value">{item.value}</strong>
                <p className="stat-detail">{item.detail}</p>
              </MotionArticle>
            ))}
          </section>

          <section className="panel-grid">
            <article className="panel">
              <p className="eyebrow">Current Loadout</p>
              <ul className="loadout-list">
                {loadout.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="panel panel-highlight">
              <p className="eyebrow">Signal Feed</p>
              <h3>Interface Sync Complete</h3>
              <p>
                The site now opens with a dedicated welcome moment, then transitions into a
                stylized landing screen instead of the default starter layout.
              </p>
            </article>
          </section>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
