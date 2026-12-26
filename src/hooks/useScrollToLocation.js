import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Ao trocar de rota, o navegador não rola a página sozinho: vai até a âncora
// da URL, quando existe, ou volta ao topo.
export default function useScrollToLocation() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));

    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);
}
