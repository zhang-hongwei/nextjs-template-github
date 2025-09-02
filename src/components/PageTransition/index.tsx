"use client";

import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";
import { TransitionGroup, CSSTransition } from "react-transition-group";
import "./transitions.css";

interface PageTransitionProps {
  children: ReactNode;
}

const PageTransition = ({ children }: PageTransitionProps) => {
  const pathname = usePathname();
  const isInitialMount = useRef(true);
  const nodeRef = useRef(null);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
    }
  }, []);

  useEffect(() => {
    console.log("log1===>>>", pathname);
  }, [pathname]);

  return (
    <TransitionGroup>
      <CSSTransition
        key={pathname}
        nodeRef={nodeRef}
        timeout={500}
        classNames="page"
        unmountOnExit
      >
        <div ref={nodeRef}>
          {children}
        </div>
      </CSSTransition>
    </TransitionGroup>
  );
};

export default PageTransition;
