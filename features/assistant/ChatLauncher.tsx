import { AssistantChat } from "./AssistantChat";
import { RobotIcon } from "./RobotIcon";
import styles from "./assistant.module.css";

export function ChatLauncher() {
  return (
    <div className={styles.widget}>
      <span className={styles.teaser} aria-hidden="true">Message me right now</span>
      <button type="button" className={styles.launcher} popoverTarget="site-chat-panel" aria-label="Open the live AI assistant">
        <RobotIcon size={38} />
      </button>
      <div id="site-chat-panel" popover="auto" role="region" aria-labelledby="site-chat-title" className={styles.panel}>
        <header className={styles.panelHeader}>
          <span className={styles.avatar}><RobotIcon size={40} /></span>
          <div className={styles.panelTitle}>
            <h2 id="site-chat-title">Live AI Assistant</h2>
            <p>Available 24/7</p>
          </div>
          <button type="button" popoverTarget="site-chat-panel" popoverTargetAction="hide" aria-label="Close chat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <AssistantChat />
      </div>
    </div>
  );
}
