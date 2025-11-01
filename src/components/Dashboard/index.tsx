import { EmployeeGrid } from "@/components/EmployeeGrid";
import { useEmployeesTable } from "@/hooks/useEmployeesTable";
import { StatsCards } from "@/components/StatsCards/";
import { GridToolbar } from "../GridToolbar/index";
import { Modal } from "@/components/Modal";
import { EditEmployeeForm } from "@/components/EditEmployeeForm";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import styles from "./style.module.scss";

// import 'ag-grid-community/styles/ag-grid.css';
import "ag-grid-community/styles/ag-theme-quartz.css";

ModuleRegistry.registerModules([AllCommunityModule]);

function Dashboard() {
  const {
    rowData,
    columnDefs,
    defaultColDef,
    gridOptions,
    onGridReady,
    quickFilterText,
    applyQuickFilter,
    exportCsv,
    density,
    setDensity,
    setDepartmentFilter,
    employeeStats,
    editingEmployee,
    setEditingEmployee,
    updateEmployee,
    addEmployee,
    isAddingEmployee,
    setIsAddingEmployee,
  } = useEmployeesTable();

  return (
    <div className="container">
      <div className={styles.dashboardContainer}>
        <header>
          <h1 className={styles.title}>Employee Dashboard</h1>
          <p className={styles.subtitle}>
            AG Grid (Client-side) • {rowData.length} rows
          </p>
        </header>
        <StatsCards {...employeeStats} />
        <GridToolbar
          quickFilterText={quickFilterText}
          onQuickFilterChange={applyQuickFilter}
          density={density}
          onDensityChange={setDensity}
          onExport={exportCsv}
          departments={employeeStats.departments || []}
          onDepartmentFilter={setDepartmentFilter}
          onAdd={() => setIsAddingEmployee(true)}
        />
        <EmployeeGrid
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          onGridReady={onGridReady}
          gridOptions={gridOptions}
          density={density}
        />
      </div>

      {/* Edit Employee Modal */}
      <Modal
        isOpen={!!editingEmployee || isAddingEmployee}
        onClose={() => editingEmployee ? setEditingEmployee(null) : setIsAddingEmployee(false)}
        title="Edit Employee"
      >
        {/* {editingEmployee && ( */}
          <EditEmployeeForm
            key={editingEmployee?.id ?? 'new'} 
            employee={editingEmployee || null}
            initialEmployeeData={rowData}
            onSubmit={editingEmployee ? updateEmployee : addEmployee}
            onCancel={() => {
              setEditingEmployee(null);
              setIsAddingEmployee(false);
            }}
          />
      </Modal>
    </div>
  );
}

export default Dashboard;
