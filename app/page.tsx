import AboutSection from "@/components/home/AboutSection";
import HomeContact from "@/components/home/HomeContact";
import HomeHero from "@/components/home/HomeHero";
import PortfolioShowcase from "@/components/home/PortfolioShowcase";
import Navbar from "@/components/site/Navbar";
import ReferenceBackground from "@/components/site/ReferenceBackground";
import SatelliteScene from "@/components/home/SatelliteScene";
import SignalGround from "@/components/home/SignalGround";
import WorldClock from "@/components/site/WorldClock";

export default function Home() {
  return <main className="site-root"><ReferenceBackground /><div className="relative z-[2]"><Navbar /><HomeHero /><WorldClock /><AboutSection /><SatelliteScene /><SignalGround /><PortfolioShowcase /><HomeContact /></div></main>;
}
