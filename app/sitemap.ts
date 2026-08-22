import type { MetadataRoute } from "next";

const baseUrl = "https://www.benjaminshimer.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/experience", "/skills", "/education", "/projects", "/projects/radar-equation-calculator", "/projects/rf-signal-visualizer", "/contact"];
  return routes.map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: route === "" ? "monthly" : "yearly", priority: route === "" ? 1 : route === "/projects" ? 0.8 : 0.7 }));
}
