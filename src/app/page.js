import Image from "next/image";
import Nav from "./components/nav.jsx";
import Hero from "./components/hero.jsx";

export default function Home() {
  return (
    <div>
      <header>
        <Nav />
      </header>
      <body>
        <Hero />
      </body>
    </div>
  );
}
