import { Top } from "../top/top";
import styles from "./editor.module.css";

type TabFile = {
  name: string;
  icon: string;
  status?: "U" | "M" | "A"; // Untracked, Modified, Added
  active?: boolean;
  color?: string;
  iconBg?: string;
};

type EditorProps = {
  activeFile: string;
  files: TabFile[];
  codeLines: React.ReactNode[];
  startLine?: number;
  onFileClick?: (fileName: string) => void;
};

export const Editor = ({
  activeFile,
  files,
  codeLines,
  startLine = 1,
  onFileClick,
}: EditorProps) => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.editor_container}>
      <div className={styles.files}>
        {files.map((file, i) => (
          <div
            key={i}
            className={
              file.active
                ? styles.file_name_active
                : styles.file_name_non_active
            }
            onClick={() => onFileClick?.(file.name)}
            style={{ cursor: "pointer" }}
          >
            <img
              className={styles.file_icon}
              src={file.icon}
              alt={`${file.name}のアイコン`}
              style={file.iconBg ? { backgroundColor: file.iconBg } : undefined}
            />
            <span style={file.color ? { color: file.color } : undefined}>
              {file.name} {file.status}
            </span>
            {file.active ? (
              <span className={styles.file_close} style={{ color: "#ffffff" }}>
                X
              </span>
            ) : (
              <span className={styles.file_close}> </span>
            )}
          </div>
        ))}
      </div>

      <div className={styles.editor}>
        {activeFile == "preview hmuto.md" ? (
          <Top />
        ) : (
          <>
            <div className={styles.run}>
              <button onClick={() => handleScroll(activeFile)}>{">"}</button>
              <div className={styles.run_bubble}>run</div>
            </div>

            <div className={styles.breadcrumbs}></div>
            <div className={styles.codespace}>
              <div className={styles.line_number}>
                {codeLines.map((_, i) => (
                  <span key={i}>{startLine + i}</span>
                ))}
              </div>
              <code>
                {codeLines.map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </code>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
