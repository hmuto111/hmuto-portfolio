export const fileContents: Record<string, React.ReactNode[]> = {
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
  "about.py": [
    <span>
      <span style={{ color: "#C586C0" }}>from</span>{" "}
      <span style={{ color: "#4EC9B0" }}>dataclasses </span>
      <span style={{ color: "#C586C0" }}>import</span>
      <span style={{ color: "#DCDCAA" }}> dataclass</span>
    </span>,
    <br />,
    <span style={{ color: "#DCDCAA" }}>@dataclass</span>,
    <span>
      <span style={{ color: "#C586C0" }}>class</span>{" "}
      <span style={{ color: "#4EC9B0" }}>AboutMe</span>:
    </span>,
    <span>
      <span style={{ color: "#9CDCFE" }}>&nbsp;&nbsp;&nbsp;&nbsp;name</span>:{" "}
      <span style={{ color: "#4EC9B0" }}>str</span>
    </span>,
    <span>
      <span style={{ color: "#9CDCFE" }}>&nbsp;&nbsp;&nbsp;&nbsp;about</span>:{" "}
      <span style={{ color: "#4EC9B0" }}>str</span>
    </span>,
    <br />,
    <span>
      <span style={{ color: "#C586C0" }}>def</span>{" "}
      <span style={{ color: "#DCDCAA" }}>show_about</span>(
      <span style={{ color: "#9CDCFE" }}>me</span>:{" "}
      <span style={{ color: "#4EC9B0" }}>AboutMe</span>):
    </span>,
    <span>
      &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "#DCDCAA" }}>render</span>(
      <span style={{ color: "#9CDCFE" }}>title</span>=
      <span style={{ color: "#CE9178" }}>"about me"</span>,{" "}
      <span style={{ color: "#9CDCFE" }}>detail</span>=
      <span style={{ color: "#9CDCFE" }}>me</span>)
    </span>,
    <br />,
    <span>
      <span style={{ color: "#C586C0" }}>if</span>{" "}
      <span style={{ color: "#9CDCFE" }}>__name__</span> =={" "}
      <span style={{ color: "#CE9178" }}>"__main__"</span>:
    </span>,
    <span>
      <span style={{ color: "#9CDCFE" }}>
        &nbsp;&nbsp;&nbsp;&nbsp;about_text
      </span>{" "}
      = (
    </span>,
    <span>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <span style={{ color: "#CE9178" }}>"茨城県出身の学生エンジニア。"</span>
    </span>,
    <span>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <span style={{ color: "#CE9178" }}>
        "高校入学とともにITの世界に入門し、ITに興味を持つ。\n"
      </span>
    </span>,
    <span>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <span style={{ color: "#CE9178" }}>"現在は専門学校に在学中であり、"</span>
    </span>,
    <span>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <span style={{ color: "#CE9178" }}>
        "'full stack engineer' を目指し日々学習している。\n"
      </span>
    </span>,
    <span>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <span style={{ color: "#CE9178" }}>
        "ネイティブアプリやRust・Goなどの言語も学習したいと考えている。"
      </span>
    </span>,
    <span>&nbsp;&nbsp;&nbsp;&nbsp;)</span>,
    <span>
      <span style={{ color: "#9CDCFE" }}>&nbsp;&nbsp;&nbsp;&nbsp;me</span> ={" "}
      <span style={{ color: "#4EC9B0" }}>AboutMe</span>(
      <span style={{ color: "#9CDCFE" }}>name</span>=
      <span style={{ color: "#CE9178" }}>"hmuto"</span>,{" "}
      <span style={{ color: "#9CDCFE" }}>about</span>=
      <span style={{ color: "#9CDCFE" }}>about_text</span>)
    </span>,
    <span>
      &nbsp;&nbsp;&nbsp;&nbsp;
      <span style={{ color: "#DCDCAA" }}>show_about</span>(
      <span style={{ color: "#9CDCFE" }}>me</span>)
    </span>,
  ],
  "works.java": [".hero {", "  position: relative;", "  height: 100vh;", "}"],
  "skils.ts": [
    'import { type RouteConfig, index } from "@react-router/dev/skils";',
    "",
    'export default [index("skils/portfolio.tsx")] satisfies RouteConfig;',
  ],
};
