import { Route, Routes } from "react-router-dom";
import App from "../App";
import ListBoard from "../pages/boards/list_board";
import ListProject from "../pages/projects/list_project";
import ProjectDetail from "../pages/projects/detail_project";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/welcome" element={<App />}></Route>
      <Route path="/boards" element={<ListBoard />}></Route>
      <Route path="/projects" element={<ListProject />}></Route>
      <Route path="/projects/:id" element={<ProjectDetail />}></Route>
      <Route path="/projects/:id/b/:c_id" element={<ProjectDetail />}></Route>
    </Routes>
  );
};

export default AppRouter;