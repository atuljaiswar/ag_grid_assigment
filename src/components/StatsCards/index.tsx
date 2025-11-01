import styles from "./style.module.scss";

export interface EmployeeStatsProps {
  averageSalary: number;
  activeEmployees: number;
  averageRating: number;
  uniqueLocations: number;
  departments: string[];
}

export function StatsCards(employeeStats: EmployeeStatsProps) {
  const { averageSalary, activeEmployees, averageRating, uniqueLocations } =
    employeeStats;
  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardStyle}>
        <div className={styles.label}>Avg Salary</div>
        <div className={styles.value}>₹{averageSalary.toLocaleString()}</div>
      </div>
      <div className={styles.cardStyle}>
        <div className={styles.label}>Active Employees</div>
        <div className={styles.value}>{activeEmployees}</div>
      </div>
      <div className={styles.cardStyle}>
        <div className={styles.label}>Avg Rating</div>
        <div className={styles.value}>{averageRating}</div>
      </div>
      <div className={styles.cardStyle}>
        <div className={styles.label}>Locations</div>
        <div className={styles.value}>{uniqueLocations}</div>
      </div>
    </div>
  );
}
