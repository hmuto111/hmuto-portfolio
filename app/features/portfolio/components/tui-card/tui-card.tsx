import styles from "./tui-card.module.css";

type ProjectData = {
  title: string;
  imageSrc?: string;
  name: string;
  stack: string[];
  status: string;
};

export const TuiCard = ({ data }: { data: ProjectData }) => {
  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <span>┌</span>
        <div className={styles.hline}></div>
        <span className={styles.title}>{data.title}</span>
        <div className={styles.hline}></div>
        <span>┐</span>
      </div>

      <div className={styles.body_row}>
        <span className={styles.vline}></span>
        <div className={styles.content}>
          {data.imageSrc ? (
            <img
              src={data.imageSrc}
              alt={data.name}
              style={{
                maxWidth: "100%",
                maxHeight: "150px",
                objectFit: "contain",
              }}
            />
          ) : (
            <div className={styles.image_placeholder}>
              [ ここにサムネイル画像 ]
            </div>
          )}
        </div>
        <span className={styles.vline}></span>
      </div>

      <div className={styles.row}>
        <span>├</span>
        <div className={styles.hline}></div>
        <span>┤</span>
      </div>

      <div className={styles.body_row}>
        <span className={styles.vline}></span>
        <div className={styles.details}>
          <div className={styles.detail_row}>
            <span className={styles.label}>name:</span>
            <span className={styles.value}>"{data.name}"</span>
          </div>
          <div className={styles.detail_row}>
            <span className={styles.label}>stack:</span>
            <span className={styles.value}>
              [{data.stack.map((s) => `"${s}"`).join(", ")}]
            </span>
          </div>
          <div className={styles.detail_row}>
            <span className={styles.label}>status:</span>
            <span className={styles.value}>"{data.status}"</span>
          </div>
        </div>
        <span className={styles.vline}></span>
      </div>

      <div className={styles.row}>
        <span>└</span>
        <div className={styles.hline}></div>
        <span>┘</span>
      </div>
    </div>
  );
};
