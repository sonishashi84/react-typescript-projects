//EmployeeForm.tsx
import React, { useState } from "react";
import type { Employee } from "../types/employee";

interface EmployeeFormProps{
    employeeProps: (emp: Employee) => void
}

function EmployeeForm({employeeProps} : EmployeeFormProps){
    const [name, setName] = useState("")
    const [department, setDepartment] = useState("")
    const [salary, setSalary] = useState("")

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("submitted")

        const newEmployeeData:Employee = {
            id: Date.now(),
            name,
            department,
            salary: Number(salary)
        }
        employeeProps(newEmployeeData)
        setName('');
        setDepartment('');
        setSalary("")
    }
    return (
        <>
        <form onSubmit={handleSubmit} className="form">
            <input type="text" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="text" placeholder="department" value={department} onChange={(e) => setDepartment(e.target.value)} />
            <input type="number" placeholder="salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
            <button type="submit">Add Employee</button>
        </form>
        </>
    )
}
export default EmployeeForm;