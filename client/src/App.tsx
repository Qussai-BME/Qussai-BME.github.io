import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteChrome } from "@/components/SiteChrome";
import NotFound from "@/pages/NotFound";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import CV from "@/pages/CV";
import Home from "@/pages/Home";
import Outputs from "@/pages/Outputs";
import Research from "@/pages/Research";
import ResearchDetail from "@/pages/ResearchDetail";
import Systems from "@/pages/Systems";
import Surgintent from "@/pages/Surgintent";
import Translation from "@/pages/Translation";
import { useSyncExternalStore } from "react";
import { Route, Router as WouterRouter, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";


// Preview build only (VITE_PREVIEW=1): the hosted preview page may only use plain #name hashes, so "/research/lite-dan" becomes "#research--lite-dan".
const toPath = (h: string) => { const n = h.replace(/^#/, ""); return !n || n === "home" ? "/" : "/" + n.split("--").join("/"); };
const toHash = (p: string) => (p === "/" ? "#home" : "#" + p.replace(/^\//, "").split("/").join("--"));
const subscribeHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };
function usePreviewLocation(): [string, (to: string) => void] {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => "");
  return [toPath(hash), (to: string) => { window.location.hash = toHash(to).slice(1); window.scrollTo(0, 0); }];
}

function Router() {
  return <SiteChrome><Switch><Route path="/" component={Home} /><Route path="/research" component={Research} /><Route path="/research/:slug" component={ResearchDetail} /><Route path="/surgintent" component={Surgintent} /><Route path="/systems" component={Systems} /><Route path="/translation" component={Translation} /><Route path="/outputs" component={Outputs} /><Route path="/cv" component={CV} /><Route path="/about" component={About} /><Route path="/contact" component={Contact} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch></SiteChrome>;
}

function App() {
  const routed = import.meta.env.VITE_PREVIEW ? <WouterRouter hook={usePreviewLocation} hrefs={toHash}><Router /></WouterRouter> : <Router />;
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster />{routed}</TooltipProvider></ThemeProvider></ErrorBoundary>;
}

export default App;
