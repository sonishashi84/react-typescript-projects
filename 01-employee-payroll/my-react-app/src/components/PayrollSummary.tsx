//PayrollSummary.tsx
import type { Employee } from "../types/employee";

interface PayrollSummaryProps{
  employees: Employee[];
}
function PayrollSummary({ employees }: PayrollSummaryProps) {
  const totalPayroll = employees.reduce((total, employee) => {
    const netSalary =
      employee.salary + employee.salary * 0.2 + employee.salary * 0.1;
    return total + netSalary;
  }, 0);
  return (
    <>
      <h2>Total Number of Employess: {employees.length}</h2>
      <h2>Total Payroll: {totalPayroll}</h2>
    </>
  );
}
export default PayrollSummary;
