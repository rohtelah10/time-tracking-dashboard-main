import Layout from "./Layout/Layout.tsx";
import { ScreenProvider } from "./ScreenContext.tsx";

const App = () => {
  return (
    <ScreenProvider>
      <Layout />
    </ScreenProvider>
  );
};

export default App;
