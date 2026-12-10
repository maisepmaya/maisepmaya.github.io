import { useEffect, useState } from "react";

export function useHashRoute(routes) {
  const read = () => window.location.hash.slice(1);
  const [hash, setHash] = useState(read);

  useEffect(() => {
    const onChange = () => setHash(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const page = routes[hash] ? hash : "inicio";

  useEffect(() => {
    const alvo = hash && !routes[hash] ? document.getElementById(hash) : null;
    if (alvo) alvo.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, routes]);

  return page;
}
