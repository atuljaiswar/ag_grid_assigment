import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import type { Employee } from "../types/employee";
import type { ColDef } from "ag-grid-community";
import styles from "./EmployeeGrid.module.scss";

type Props = {
  rowData: Employee[];
  columnDefs: ColDef<Employee>[];
  defaultColDef: ColDef<Employee>;
  onGridReady: any;
  gridOptions: any;
  density: "compact" | "standard" | "comfortable";
};

export function EmployeeGrid({
  rowData,
  columnDefs,
  defaultColDef,
  onGridReady,
  gridOptions,
  density,
}: Props) {
  
  const rowHeight = useMemo(() => {
    switch (density) {
      case "compact":
        return 32;
      case "comfortable":
        return 52;
      default:
        return 42;
    }
  }, [density]);

  return (
    <div className={`ag-theme-quartz-dark ${styles.gridWrapper}`}>
      <AgGridReact<Employee>
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onGridReady={onGridReady}
        gridOptions={gridOptions}
        rowHeight={rowHeight}
      />
    </div>
  );
}
