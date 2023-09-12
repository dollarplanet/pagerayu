import {MutableRefObject, useEffect, useMemo, useState} from "react";

export function useIsInViewport(ref: MutableRefObject<any>) {
  const [isIntersecting, setIsIntersecting] = useState(false);

  const observer = useMemo(function() {
    return new IntersectionObserver(function([entry]) {
      setIsIntersecting(entry.isIntersecting);
    });
  }, []);

  useEffect(function() {
    observer.observe(ref.current);

    return function() {
      observer.disconnect();
    };
  }, [ref, observer]);

  return isIntersecting;
}
