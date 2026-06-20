//App.tsx
import { useState } from 'react'
import employeeData from './data/employeeData'
import EmployeeForm from './components/EmployeeForm'
import EmployeeList from './components/EmployeeList'
import PayrollSummary from './components/PayrollSummary'
import type { Employee } from "./types/employee";
import './App.css'

function App() {
 const [employees, setEmployees] = useState<Employee[]>(employeeData)
console.log(employees)

const onAddEmployee = (newEmployee: Employee) => {
 setEmployees((prevEmployees) => [...prevEmployees, newEmployee])
}
const handleDelete = (id: number) => {
  let filteredEmployee = employees.filter((employee) => employee.id !== id);
  setEmployees(filteredEmployee)
}

  return (
     <div className="container">
      <h1>Employee Payroll Management</h1>
      <PayrollSummary employees={employees}/>
      <EmployeeForm employeeProps={onAddEmployee} />
      <EmployeeList employees={employees} removeEmployee={handleDelete} />
    </div>
  )
}

export default App
