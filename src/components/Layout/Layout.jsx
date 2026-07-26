import Background from "../Background/Background";
import Navbar from "../Navbar/Navbar";

export default function Layout({ children }) {
  return (
    <>
      <Background />
      <Navbar />

      <main>
        {children}
      </main>
    </>
  );
}