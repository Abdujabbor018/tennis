import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layouts/Layout"; 
import Landing from "./pages/Landing";
import News from "./pages/News/News";
import Club from "./pages/Club/Club";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Landing />} />
        <Route path="news" element={<News />} />
        <Route path="club" element={<Club />} /> 
      </Route>
    </Routes>
  );
};

export default App;
