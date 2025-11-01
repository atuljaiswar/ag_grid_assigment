# Employee Dashboard - AG Grid Assignment

A modern, responsive employee management dashboard built with React, TypeScript, and AG Grid Community Edition.

## 🚀 Features

- **Interactive Data Grid** - Powered by AG Grid Community with 20 employee records
- **CRUD Operations**
  - ✅ Add new employees
  - ✅ Edit existing employees
  - ✅ Delete employees (with confirmation)
- **Advanced Filtering**
  - Quick search across all fields
  - Department filter
  - Column-specific filters with floating filter row
- **Responsive Design**
  - Mobile-friendly pagination
  - Adaptive form layouts
  - Optimized for all screen sizes
- **Data Export** - Export grid data as CSV
- **Density Control** - Switch between Compact, Standard, and Comfortable row heights
- **Statistics Dashboard** - Real-time employee statistics cards
- **Form Validation** - React Hook Form with field validation

## 🛠️ Tech Stack

- **React 19** - Latest React with React Compiler
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **AG Grid Community** - Feature-rich data grid
- **React Hook Form** - Performant form management
- **SCSS Modules** - Scoped styling
- **ESLint** - Code quality and consistency

## 📋 Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

## 🏃 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173` (or another port if 5173 is busy).

### 3. Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### 4. Preview Production Build

```bash
npm run preview
```

### 5. Run Linter

```bash
npm run lint
```

## 📁 Project Structure

```
ag-grid-assignment/
├── src/
│   ├── assets/              # Static assets
│   │   └── employees.json   # Employee data
│   ├── components/          # React components
│   │   ├── ActionsCellRenderer/  # Edit/Delete buttons for grid
│   │   ├── Dashboard/            # Main dashboard container
│   │   ├── EditEmployeeForm/     # Employee form (add/edit)
│   │   ├── EmployeeGrid/         # AG Grid wrapper
│   │   ├── GridToolbar/          # Search, filters, export controls
│   │   ├── Modal/                # Reusable modal component
│   │   └── StatsCards/           # Employee statistics cards
│   ├── hooks/
│   │   └── useEmployeesTable.ts  # Main data management hook
│   ├── types/
│   │   └── employee.ts           # TypeScript type definitions
│   ├── App.tsx              # Root component
│   └── main.tsx             # Application entry point
├── public/                  # Public assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md               # This file
```

## 🎯 Key Features Explained

### Employee Grid
- **20 columns** including ID, Name, Email, Department, Position, Salary, etc.
- **Sorting** - Click column headers to sort
- **Filtering** - Use floating filters below headers
- **Pagination** - 10 rows per page (configurable)
- **Pinned Actions Column** - Edit and Delete buttons always visible on the left

### Add/Edit Employees
- Click **"+ Add Employee"** to create a new employee
- Click **Edit (✏️)** icon in any row to modify employee details
- Form includes validation for all required fields
- Skills can be entered as comma-separated values

### Delete Employees
- Click **Delete (🗑️)** icon to remove an employee
- Confirmation dialog prevents accidental deletion

### Filtering Options
1. **Quick Search** - Search across all fields in real-time
2. **Department Filter** - Filter by specific department or view all
3. **Column Filters** - Use filters in the floating filter row

### Density Control
Switch between three row height options:
- **Compact** - More rows visible, tighter spacing
- **Standard** - Default, balanced spacing
- **Comfortable** - Larger rows, easier to read

## 📱 Mobile Responsive

The application is fully responsive with:
- Adaptive pagination controls on mobile devices
- Form layouts that stack on small screens
- Touch-friendly button sizes
- Optimized grid rendering for mobile viewports

## 🔧 Configuration

### Change Page Size
Edit `src/hooks/useEmployeesTable.ts`:
```typescript
paginationPageSize: 10, // Change to your desired page size
```

### Modify Employee Data
Edit `src/assets/employees.json` to change the initial employee dataset.

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production-ready application |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

