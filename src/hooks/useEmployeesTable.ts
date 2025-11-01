import { useCallback, useMemo, useRef, useState } from "react";
import type {
  ColDef,
  GridApi,
  GridOptions,
  GridReadyEvent,
} from "ag-grid-community";
import type {
  Employee,
  EmployeesResponse,
  EmployeeStatsProps,
} from "../types/employee";
import data from "../assets/employees.json";
import { ActionsCellRenderer } from "@/components/ActionsCellRenderer";

export type UseEmployeesTableResult = {
  rowData: Employee[];
  columnDefs: ColDef<Employee>[];
  defaultColDef: ColDef<Employee>;
  gridOptions: GridOptions<Employee>;
  onGridReady: (e: GridReadyEvent<Employee>) => void;
  quickFilterText: string;
  applyQuickFilter: (v: string) => void;
  exportCsv: () => void;
  density: "compact" | "standard" | "comfortable";
  setDensity: (d: "compact" | "standard" | "comfortable") => void;
  employeeStats: EmployeeStatsProps;
  setDepartmentFilter: (dept: string | "all") => void;
  updateEmployee: (employee: Employee) => void;
  deleteEmployee: (employee: Employee) => void;
  editingEmployee: Employee | null;
  setEditingEmployee: (employee: Employee | null) => void;
  addEmployee: (employee: Omit<Employee, "id">, initialEmployeeData?: any) => void;
  isAddingEmployee: boolean;
  setIsAddingEmployee: (isAdding: boolean) => void;
};

export function useEmployeesTable(): UseEmployeesTableResult {
  const { employees: initialEmployees } = data as EmployeesResponse;
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isAddingEmployee, setIsAddingEmployee] = useState(false);
  const [quickFilterText, setQuickFilterText] = useState("");
  const [density, setDensity] = useState<
    "compact" | "standard" | "comfortable"
  >("standard");
  const gridApiRef = useRef<GridApi<Employee> | null>(null);

  // Update employee function
  const updateEmployee = useCallback((updatedEmployee: Employee) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === updatedEmployee.id ? updatedEmployee : emp))
    );
    setEditingEmployee(null);
  }, [setEditingEmployee, setEmployees]);

  // Add employee function
  const addEmployee = useCallback((newEmployee: Omit<Employee, "id">, initialEmployeeData: any[]) => {
    //  Find the highest existing ID and add 1 and include zero if employees is empty Math.max() would return -Infinity
    const newId = Math.max(...initialEmployeeData.map((e) => e.id), 0) + 1;
    const employeeWithId: Employee = {
      ...(newEmployee as Employee),
      id: newId,
    };
    setEmployees((prev) => [employeeWithId, ...prev]);
    setIsAddingEmployee(false);
  }, [setEmployees, setIsAddingEmployee]);

  // Delete employee function
  const deleteEmployee = useCallback((employeeToDelete: Employee) => {
    if (
      window.confirm(
        `Are you sure you want to delete ${employeeToDelete.firstName} ${employeeToDelete.lastName}?`
      )
    ) {
      setEmployees((prev) =>
        prev.filter((emp) => emp.id !== employeeToDelete.id)
      );
    }
  }, [setEmployees]);

  const columnDefs = useMemo<ColDef<Employee>[]>(
    () => [
      {
        headerName: "Actions",
        cellRenderer: ActionsCellRenderer,
        cellRendererParams: {
          onEdit: setEditingEmployee,
          onDelete: deleteEmployee,
        },
        filter: false,
        sortable: false,
        maxWidth: 90,
        pinned: "left",
      },
      {
        headerName: "ID",
        field: "id",
        filter: "agNumberColumnFilter",
        maxWidth: 100,
      },
      {
        headerName: "Name",
        filter: false,
        valueGetter: (p) => `${p.data?.firstName} ${p.data?.lastName}`,
      },
      {
        headerName: "Email",
        field: "email",
        filter: "agTextColumnFilter",
        minWidth: 220,
      },
      {
        headerName: "Department",
        field: "department",
        filter: "agTextColumnFilter",
      },
      {
        headerName: "Position",
        field: "position",
        filter: "agTextColumnFilter",
        minWidth: 200,
      },
      {
        headerName: "Location",
        field: "location",
        filter: "agTextColumnFilter",
      },
      {
        headerName: "Salary",
        field: "salary",
        filter: "agNumberColumnFilter",
        valueFormatter: (p) => `₹${p.value.toLocaleString()}`,
      },
      {
        headerName: "Hire Date",
        field: "hireDate",
        filter: "agDateColumnFilter",
      },
      {
        headerName: "Age",
        field: "age",
        filter: "agNumberColumnFilter",
        maxWidth: 100,
      },
      {
        headerName: "Rating",
        field: "performanceRating",
        filter: "agNumberColumnFilter",
        maxWidth: 120,
      },
      {
        headerName: "Projects",
        field: "projectsCompleted",
        filter: "agNumberColumnFilter",
        maxWidth: 120,
      },
      {
        headerName: "Active",
        field: "isActive",
        maxWidth: 110,
        valueFormatter: (p) => (p.value ? "Yes" : "No"),
      },
      { headerName: "Manager", field: "manager", filter: "agTextColumnFilter" },
      {
        headerName: "Skills",
        field: "skills",
        valueFormatter: (p) => (p.value as string[]).join(", "),
        minWidth: 250,
      },
    ],
    [deleteEmployee]
  );

  const defaultColDef = useMemo<ColDef<Employee>>(
    () => ({
      sortable: true,
      resizable: true,
      filter: false,
      // to work floating pointer we need to enable filter
      floatingFilter: true,
    }),
    []
  );

  const gridOptions = useMemo<GridOptions<Employee>>(
    () => ({
      rowModelType: "clientSide",
      animateRows: true,
      suppressRowClickSelection: false,
      rowSelection: "single",
      pagination: true,
      paginationPageSize: 10,
    }),
    []
  );

  const onGridReady = useCallback((e: GridReadyEvent<Employee>) => {
    gridApiRef.current = e.api;
  }, []);

  const exportCsv = useCallback(() => {
    gridApiRef.current?.exportDataAsCsv({
      fileName: "employees.csv",
    });
  }, []);

  // employee quick filter
  const applyQuickFilter = useCallback((value: string) => {
    setQuickFilterText(value);
    gridApiRef.current?.setGridOption("quickFilterText", value);
  }, []);

  // department filter
  const setDepartmentFilter = useCallback((dept: string | "all") => {
    const api = gridApiRef.current;
    if (!api) return;

    const model =
      dept === "all"
        ? null
        : {
            department: {
              filterType: "text",
              type: "equals",
              filter: dept,
            },
          };
    api.setFilterModel(model);
  }, []);

  const employeeStats = useMemo(() => {
    const total = employees.length;
    const active = employees.filter((e) => e.isActive).length;
    const avgSalary = Math.round(
      employees.reduce((s, e) => s + e.salary, 0) / total
    );
    const avgRating = Number(
      (employees.reduce((s, e) => s + e.performanceRating, 0) / total).toFixed(
        1
      )
    );
    const locations = new Set(employees.map((e) => e.location)).size;
    const depts = Array.from(
      new Set(employees.map((e) => e.department))
    ).sort();

    return {
      totalEmployees: total,
      activeEmployees: active,
      averageSalary: avgSalary,
      averageRating: avgRating,
      uniqueLocations: locations,
      departments: depts,
    };
  }, [employees]);

  return {
    rowData: employees,
    columnDefs,
    defaultColDef,
    gridOptions,
    onGridReady,
    quickFilterText,
    applyQuickFilter,
    exportCsv,
    density,
    setDensity,
    employeeStats,
    setDepartmentFilter,
    updateEmployee,
    deleteEmployee,
    editingEmployee,
    setEditingEmployee,
    addEmployee,
    isAddingEmployee,
    setIsAddingEmployee,
  };
}
