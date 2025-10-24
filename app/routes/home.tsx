import type { Route } from "./+types/home";
import  LandingPage  from '../welcome/LandingPage';

// import Header from "../component/general/Header"
// import StatsStrip from "../component/general/StatsStrip"
// import HomePage from "./pages/public/HomePage"
// import About from "./pages/public/About"
// import HowItWorksSection from "./pages/public/HowItWorksSection"
// import FeaturedProjectsSection from "./pages/public/FeaturedProjectsSection"
// import Terms from "./pages/public/Terms"
// import FAQSection from "./pages/public/FAQSection"
// import Footer from "../component/general/Footer"
 
export function meta({}: Route.MetaArgs) {
  return [
    { title: "final" },
    { name: "description", content: "Welcome to React Router!" },
  
  ];
}

export default function Home() {
  return (
    <div>
      <LandingPage />
    </div>
  );
}
