import styles from "./about.module.css";
import { Terminal } from "../terminal/terminal";
import { TuiProfileCard } from "../tui-profile-card/tui-profile-card";
import hmuto_icon from "@/assets/hmuto-icon.png";

export const About = () => {
  return (
    <>
      <Terminal command="python about.py">
        <div className={styles.profile_container}>
          <TuiProfileCard
            data={{
              title: "about me",
              name: "hmuto",
              imageSrc: hmuto_icon,
              description:
                '茨城県出身の学生エンジニア。高校入学とともにITの世界に入門し、ITに興味を持つ。現在は専門学校に在学中であり、"full stack engineer" を目指し日々学習している。\nネイティブアプリやRust・Goなどの言語も学習したいと考えている。',
              width: "90%",
              height: "90%",
            }}
          ></TuiProfileCard>
        </div>
      </Terminal>
    </>
  );
};
