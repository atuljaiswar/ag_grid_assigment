import type { ChangeEvent } from "react";
import styles from "./style.module.scss";

type Props = {
  quickFilterText: string;
  onQuickFilterChange: (value: string) => void;
  density: "compact" | "standard" | "comfortable";
  onDensityChange: (d: "compact" | "standard" | "comfortable") => void;
  onExport: () => void;
  departments?: string[];
  onDepartmentFilter?: (dept: string | "all") => void;
  onAdd?: () => void;
};

export function GridToolbar({
  quickFilterText,
  onQuickFilterChange,
  density,
  onDensityChange,
  onExport,
  departments = [],
  onDepartmentFilter,
  onAdd,
}: Props) {
  
  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    onQuickFilterChange(e.target.value);

  return (
    <div className={styles.gridToolbarContainer}>
      <div className={styles.gridToolWrapper}>
        <button onClick={onAdd} className={styles.gridToolButton}>+ Add Employee</button>
        <button onClick={onExport} className={styles.gridToolButton}>
          Export as CSV
        </button>
        {onDepartmentFilter && (
          <select
            onChange={(e) => onDepartmentFilter(e.target.value as any)}
            className={styles.gridToolSelect}
          >
            <option value="all">Dept: All</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className={styles.searchDensityWrapper}>
        <div className={styles.searchInput}>
          <input
            type="text"
            placeholder="Search employees..."
            value={quickFilterText}
            onChange={handleChange}
          />
        </div>
        <div className={styles.densitySelector}>
          <select
            value={density}
            onChange={(e) =>
              onDensityChange(e.target.value as Props["density"])
            }
          >
            <option value="compact">Compact</option>
            <option value="standard">Standard</option>
            <option value="comfortable">Comfortable</option>
          </select>
        </div>
      </div>
    </div>
  );
}
