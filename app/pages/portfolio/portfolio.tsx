import { useState } from "react";
import { Editor } from "../../features/portfolio/components/editor/editor";
import styles from "./portfolio.module.css";
import react_logo from "../../assets/react-icon.svg";
import ts_logo from "../../assets/typescript-icon.svg";
import css_logo from "../../assets/css-icon.svg";
import md_logo from "../../assets/markdown-icon.svg";

export const Portfolio = () => {
  const fileContents: Record<string, React.ReactNode[]> = {
    "hmuto.md": [
      <span style={{ color: "#3794FF", fontWeight: "bold" }}># hmuto 💩</span>,
      <span style={{ color: "#3794FF", fontWeight: "bold" }}>
        ## ancient assassin engineer
      </span>,
      <span style={{ color: "#3794FF", fontWeight: "bold" }}>
        ### Just a student engineer who loves coding.
      </span>,
      <br />,
      <span>
        [![<span style={{ color: "#D9826F" }}>Github</span>
        ](github-logo.svg)](
        <a
          style={{ color: "#ffffff", borderBottomColor: "#ffffff" }}
          href="https://github.com/hmuto111"
        >
          https://github.com/hmuto111
        </a>
        )
      </span>,
      <span>
        [![<span style={{ color: "#D9826F" }}>Qiita</span>
        ](qiita-logo.svg)](
        <a
          style={{ color: "#ffffff", borderBottomColor: "#ffffff" }}
          href="https://qiita.com/hmuto111"
        >
          https://qiita.com/hmuto111
        </a>
        )
      </span>,
      <span>
        [![<span style={{ color: "#D9826F" }}>X</span>
        ](x-logo.svg)](
        <a
          style={{ color: "#ffffff", borderBottomColor: "#ffffff" }}
          href="https://x.com/"
        >
          https://x.com/hmuto111
        </a>
        )
      </span>,
    ],
    "about.tsx": [
      'import styles from "./about.module.css";',
      "",
      "export const about = () => {",
      "  return <div>about</div>;",
      "};",
    ],
    "works.module.css": [
      ".hero {",
      "  position: relative;",
      "  height: 100vh;",
      "}",
    ],
    "skils.ts": [
      'import { type RouteConfig, index } from "@react-router/dev/skils";',
      "",
      'export default [index("skils/portfolio.tsx")] satisfies RouteConfig;',
    ],
  };

  const [activeFile, setActiveFile] = useState<string>("preview hmuto.md");

  const files = [
    {
      name: "preview hmuto.md",
      icon: md_logo,
      active: activeFile === "preview hmuto.md",
      color: "#ffffff",
      iconBg: "#ffffff",
    },
    {
      name: "hmuto.md",
      icon: md_logo,
      status: "U" as const,
      active: activeFile === "hmuto.md",
      iconBg: "#ffffff",
    },
    {
      name: "about.tsx",
      icon: react_logo,
      status: "U" as const,
      active: activeFile === "about.tsx",
    },
    {
      name: "works.module.css",
      icon: css_logo,
      status: "U" as const,
      color: "#e7b43e",
      active: activeFile === "works.module.css",
    },
    {
      name: "skils.ts",
      icon: ts_logo,
      status: "M" as const,
      active: activeFile === "skils.ts",
    },
  ];

  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <section className={styles.hero_section}>
          <Editor
            activeFile={activeFile}
            files={files}
            codeLines={fileContents[activeFile] || []}
            onFileClick={setActiveFile}
          />
        </section>
      </div>
    </main>
  );
};
