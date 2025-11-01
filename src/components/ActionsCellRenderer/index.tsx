import type { ICellRendererParams } from "ag-grid-community";
import type { Employee } from "@/types/employee";
import styles from "./style.module.scss";

type ActionsCellRendererProps = ICellRendererParams<Employee> & {
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
};

export function ActionsCellRenderer({
  data,
  onEdit,
  onDelete,
}: ActionsCellRendererProps) {
  if (!data) return null;

  return (
    <div className={styles.actions}>
      <button
        onClick={() => onEdit(data)}
        className={styles.editButton}
        title="Edit"
      >
        ✏️
      </button>
      <button
        onClick={() => onDelete(data)}
        className={styles.deleteButton}
        title="Delete"
      >
        🗑️
      </button>
    </div>
  );
}
