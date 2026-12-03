import { lazy, Suspense } from "react";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
import { LoadingProvider } from "./context/LoadingProvider";
import ProjectBrowser from "./components/ProjectBrowser";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import "./components/styles/Repairs.css";

const App = () => {
  if (window.location.pathname.replace(/\/$/, "") === "/projects") return <><Navbar /><main className="archive-page"><ProjectBrowser archive /></main><Contact /></>;
  return (
    <>
      <LoadingProvider>
        <Suspense>
          <MainContainer>
            <Suspense>
              <CharacterModel />
            </Suspense>
          </MainContainer>
        </Suspense>
      </LoadingProvider>
    </>
  );
};

export default App;
