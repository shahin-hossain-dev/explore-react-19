import "./App.css";
import ExploreUseMemo from "./components/ExploreUseMemo";
import ExploreUseCallback from "./components/ExploreUseCallback";
import ExploreUseHook from "./components/ExploreUseHook/ExploreUseHook";
import Message from "./components/useOptimistic/Message";
import ReactMemo from "./components/ReactMemo/ReactMemo";

function App() {
  return (
    <>
      {/* <ExploreUseMemo /> */}
      {/* <ExploreUseCallback /> */}
      {/* <ExploreUseHook /> */}
      {/* <Message /> */}
      <ReactMemo />
    </>
  );
}

export default App;
