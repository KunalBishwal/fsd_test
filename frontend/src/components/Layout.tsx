import Header from "./Header";
import useScrollReveal from "../hooks/useScrollReveal";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  useScrollReveal();

  return (
    <>
      <Header />
      <main className="container" style={{ paddingBottom: "4rem" }}>
        {children}
      </main>
    </>
  );
};

export default Layout;
