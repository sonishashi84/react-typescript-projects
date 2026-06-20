//calculatePay.ts
export const calculateGrossPay = (salary: number): number => {
    const HRA = salary*0.2;
    const MEDICAL = salary*0.1;
    return salary + HRA + MEDICAL
}
