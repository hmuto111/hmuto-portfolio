import styles from "./top.module.css";

export const Top = () => {
  return (
    <div className={styles.top}>
      <h1>hmuto 💩</h1>
      <h2>ancient assassin engineer</h2>
      <h3>Just a student engineer who loves coding.</h3>
      <div className={styles.icons}>
        <a href="https://github.com/hmuto111" className={styles.icon}>
          <img
            src="/app/assets/github-mark.svg
            "
            alt="githubのアイコン"
          />
        </a>
        <a href="https://qiita.com/hmuto111" className={styles.icon}>
          <img
            src="/app/assets/qiita-icon.png
            "
            alt="qiitaのアイコン"
          />
        </a>
        <a
          href="https://x.com/hmuto111"
          className={`${styles.icon} ${styles.iconX}`}
        >
          <img
            src="/app/assets/x-icon.svg
            "
            alt="xのアイコン"
          />
        </a>
      </div>
    </div>
  );
};
