import styles from "./tui-profile-card.module.css";

type ProfileData = {
  title: string;
  imageSrc?: string;
  name: string;
  description: string;
  width?: string;
  height?: string;
};

export const TuiProfileCard = ({ data }: { data: ProfileData }) => {
  return (
    <div
      className={styles.container}
      style={{ width: data.width, height: data.height }}
    >
      <div className={styles.row}>
        <span>┌</span>
        <div className={styles.hline}></div>
        <span className={styles.title}>{data.title}</span>
        <div className={styles.hline}></div>
        <span>┐</span>
      </div>

      <div className={styles.body_row}>
        <span className={styles.vline}></span>

        <div className={styles.content_wrapper}>
          <div className={styles.left_col}>
            {data.imageSrc ? (
              <img
                src={data.imageSrc}
                alt={data.name}
                className={styles.profile_image}
              />
            ) : (
              <div className={styles.image_placeholder}>[ IMG ]</div>
            )}
          </div>

          <div className={styles.separator}></div>

          <div className={styles.right_col}>
            <div className={styles.detail_row}>
              <span className={styles.label}>name:</span>
              <span className={styles.value}>"{data.name}"</span>
            </div>
            <div className={styles.description_block}>
              <span className={styles.label}>about:</span>
              <p className={styles.description_text}>{data.description}</p>
            </div>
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
