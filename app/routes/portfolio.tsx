import type { Route } from "./+types/portfolio";
import { Portfolio } from "../pages/portfolio/portfolio";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "hmuto's portfolio." },
    { name: "description", content: "Welcome to @hmuto portfolio!!" },
  ];
}

const PortfolioPage = () => {
  return <Portfolio />;
};

export default PortfolioPage;
