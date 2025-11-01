export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  hireDate: string; // ISO date string
  age: number;
  location: string;
  performanceRating: number;
  projectsCompleted: number;
  isActive: boolean;
  skills: string[];
  manager: string | null;
};

export type EmployeeStatsProps = {
    averageSalary: number;
    activeEmployees: number;
    averageRating: number;
    uniqueLocations: number;
    departments: string[];
  };

export type EmployeesResponse = {
  employees: Employee[];
};

export function getEmployeeFullName(employee: Employee): string {
  return `${employee.firstName} ${employee.lastName}`;
}


