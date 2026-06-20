//EmployeeList.tsx
import {calculateGrossPay} from "../utils/calculatePay"
import type { Employee } from "../types/employee";

interface EmployeeListProps{
  employees: Employee[];
  removeEmployee: (id: number) => void;
}
function EmployeeList({ employees, removeEmployee } : EmployeeListProps) {
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Basic Pay</th>
            <th>Gross Pay</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={5}>No Employee Found</td>
            </tr>
          ) : (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.salary}</td>
                <td>{Math.ceil(calculateGrossPay(employee.salary))}</td>
                <td>
                  <button onClick={() => removeEmployee(employee.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}
export default EmployeeList;
