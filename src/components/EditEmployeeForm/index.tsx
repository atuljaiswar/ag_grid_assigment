import { useForm } from "react-hook-form";
import type { Employee } from "@/types/employee";
import styles from "./style.module.scss";

type EditEmployeeFormProps = {
  employee: Employee | null;
  onSubmit: (data: any, initialEmployeeData?: any) => void;
  onCancel: () => void;
  initialEmployeeData: any;
};

function getDefaultValues(employee: Employee | null) {
  if (employee) {
    return {
      ...employee,
      skills: employee.skills.join(", "), // Convert array to string
    };
  }
  
  // Default values for new employee
  return {
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    position: "",
    location: "",
    salary: 0,
    hireDate: "",
    age: 0,
    performanceRating: 0,
    projectsCompleted: 0,
    isActive: true,
    manager: "",
    skills: "",
  } as any;
}

export function EditEmployeeForm({
  employee,
  onSubmit,
  onCancel,
  initialEmployeeData,
}: EditEmployeeFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Employee>({
    defaultValues: getDefaultValues(employee)
  });

  const onFormSubmit = (data: any) => {
    // Convert skills back to array
    const processedData = {
      ...data,
      skills:
        typeof data.skills === "string"
          ? data.skills
              .split(",")
              .map((s: string) => s.trim())
              .filter(Boolean)
          : data.skills,
    };
    employee ? onSubmit(processedData) : onSubmit(processedData, initialEmployeeData as any);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className={styles.form}>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>First Name *</label>
          <input
            {...register("firstName", { required: "First name is required" })}
          />
          {errors.firstName && (
            <span className={styles.error}>{errors.firstName.message}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Last Name *</label>
          <input
            {...register("lastName", { required: "Last name is required" })}
          />
          {errors.lastName && (
            <span className={styles.error}>{errors.lastName.message}</span>
          )}
        </div>
      </div>

      <div className={styles.formGroup}>
        <label>Email *</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && (
          <span className={styles.error}>{errors.email.message}</span>
        )}
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Department *</label>
          <input
            {...register("department", { required: "Department is required" })}
          />
          {errors.department && (
            <span className={styles.error}>{errors.department.message}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Position *</label>
          <input
            {...register("position", { required: "Position is required" })}
          />
          {errors.position && (
            <span className={styles.error}>{errors.position.message}</span>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Location *</label>
          <input
            {...register("location", { required: "Location is required" })}
          />
          {errors.location && (
            <span className={styles.error}>{errors.location.message}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Salary *</label>
          <input
            type="number"
            {...register("salary", {
              required: "Salary is required",
              valueAsNumber: true,
            })}
          />
          {errors.salary && (
            <span className={styles.error}>{errors.salary.message}</span>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Hire Date *</label>
          <input
            type="date"
            {...register("hireDate", { required: "Hire date is required" })}
          />
          {errors.hireDate && (
            <span className={styles.error}>{errors.hireDate.message}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Age *</label>
          <input
            type="number"
            {...register("age", {
              required: "Age is required",
              valueAsNumber: true,
            })}
          />
          {errors.age && (
            <span className={styles.error}>{errors.age.message}</span>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>Performance Rating *</label>
          <input
            type="number"
            step="0.1"
            {...register("performanceRating", {
              required: "Rating is required",
              valueAsNumber: true,
            })}
          />
          {errors.performanceRating && (
            <span className={styles.error}>
              {errors.performanceRating.message}
            </span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Projects Completed *</label>
          <input
            type="number"
            {...register("projectsCompleted", {
              required: "Projects is required",
              valueAsNumber: true,
            })}
          />
          {errors.projectsCompleted && (
            <span className={styles.error}>
              {errors.projectsCompleted.message}
            </span>
          )}
        </div>
      </div>

      <div className={styles.formGroup}>
        <label>Manager</label>
        <input {...register("manager")} placeholder="Optional" />
      </div>

      <div className={styles.formGroup}>
        <label>Skills (comma separated) *</label>
        <input
          {...register("skills", {
            required: "Skills are required",
          })}
          placeholder="React, TypeScript, Node.js"
        />
        {errors.skills && (
          <span className={styles.error}>{errors.skills.message}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" {...register("isActive")} />
          <span>Active Employee</span>
        </label>
      </div>

      <div className={styles.formActions}>
        <button
          type="button"
          onClick={onCancel}
          className={styles.cancelButton}
        >
          Cancel
        </button>
        <button type="submit" className={styles.submitButton}>
          {employee ? "Update Employee" : "Add Employee"}
        </button>
      </div>
    </form>
  );
}
