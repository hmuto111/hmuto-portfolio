import type React from "react";
import styles from "./terminal.module.css";

type TerminalProps = {
  command: string;
  children: React.ReactNode;
};

export const Terminal = ({ command, children }: TerminalProps) => {
  return (
    <div className={styles.terminal}>
      <div className={styles.title_bar_wrapper}>
        <div className={styles.title_bar}>
          <span className={styles.title_bar_info}>
            ancient-assassin@hmuto: ~/hmuto-portfolio
          </span>
          <div className={styles.title_bar_buttons}>
            <button>_</button>
            <button>□</button>
            <button>X</button>
          </div>
        </div>
      </div>
      <div className={styles.command_line}>
        <div className={styles.prompt}>
          <span style={{ color: "#8AE234" }}>ancient-assassin@hmuto</span>:
          <span style={{ color: "#729FCF" }}>~/hmuto-portfolio</span>
          <span>
            {"$ "}
            {command}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
};
