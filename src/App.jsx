import { useEffect, useState } from "react";
import Collections from "./pages/Collections.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import Locations from "./pages/Locations.jsx";
import Product from "./pages/Product.jsx";
import Reviews from "./pages/Reviews.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";

function readRoute() {
  return window.location.hash.replace(/^#/, "") || "/";
}

function useRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    function handleRouteChange() {
      setRoute(readRoute());
      window.scrollTo({ top: 0 });
    }

    window.addEventListener("hashchange", handleRouteChange);
    return () => window.removeEventListener("hashchange", handleRouteChange);
  }, []);

  return route;
}

export default function App() {
  const route = useRoute();
  const [, page, slug] = route.split("/");

  let content;
  if (page === "collections") content = <Collections />;
  else if (page === "product") content = <Product key={slug} slug={slug} />;
  else if (page === "reviews") content = <Reviews />;
  else if (page === "locations") content = <Locations />;
  else if (page === "contact") content = <Contact />;
  else content = <Home />;

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-brand-text antialiased">
      <Header route={route} />
      <main className="flex-1">{content}</main>
      <Footer />
    </div>
  );
}
