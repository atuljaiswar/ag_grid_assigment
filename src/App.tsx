import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

// import 'ag-grid-community/styles/ag-grid.css';
import "ag-grid-community/styles/ag-theme-quartz.css";
import Dashboard from "./components/Dashboard";

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  return <Dashboard />;
}

export default App;
