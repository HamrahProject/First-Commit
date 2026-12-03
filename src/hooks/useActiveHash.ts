import { useEffect, useState } from "react";

const getHash = () => window.location.hash || "#root";

export function useActiveHash() {
  const [active, setActive] = useState(getHash);

  useEffect(() => {
    const onHashChange = () => setActive(getHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return active;
}
