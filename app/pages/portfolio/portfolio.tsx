import { useState } from "react";
import { Editor } from "@/features/portfolio/components/editor/editor";
import { About } from "@/features/portfolio/components/about/about";
import styles from "./portfolio.module.css";
import { fileContents } from "@/data/file-contents";
import py_logo from "@/assets/python-icon.svg";
import ts_logo from "@/assets/typescript-icon.svg";
import java_logo from "@/assets/java-icon.svg";
import md_logo from "@/assets/markdown-icon.svg";

export const Portfolio = () => {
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
      name: "about.py",
      icon: py_logo,
      status: "U" as const,
      active: activeFile === "about.py",
    },
    {
      name: "works.java",
      icon: java_logo,
      status: "U" as const,
      color: "#e7b43e",
      active: activeFile === "works.java",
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
      <div id="about.py" className={styles.about}>
        <section className={styles.about_section}>
          <About />
        </section>
      </div>
    </main>
  );
};
