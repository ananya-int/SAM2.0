import React from "react";
import Sidemenu from "./Sidemenu";
import Header from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  minimal?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, minimal = false }) => {
  if (minimal) {
    return <>{children}</>;
  }
  return (
    <div className="App">
      <div className="ContentWrapper">
        <Sidemenu />
        <main className="main">
          <Header />
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
