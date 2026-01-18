import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layouts/Layout"; 
import Landing from "./pages/Landing";
import News from "./pages/News/News";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Landing />} />
        <Route path="news" element={<News />} />
      </Route>
    </Routes>
  );
};

export default App;