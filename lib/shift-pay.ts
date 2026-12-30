export type ShiftInputs={scheduledHours:number;unpaidBreakMinutes:number;shifts:number;hourlyRate:number;overtimeHours:number;overtimeMultiplier:number;actualGross:number};
const nonnegative=(v:number,max:number)=>Number.isFinite(v)?Math.min(max,Math.max(v,0)):0;
export function calcShiftPay(i:ShiftInputs){
  const hours=nonnegative(i.scheduledHours,24),breakHours=Math.min(hours,nonnegative(i.unpaidBreakMinutes,1440)/60);
  const shifts=Math.floor(nonnegative(i.shifts,366)),rate=nonnegative(i.hourlyRate,10000);
  const overtime=nonnegative(i.overtimeHours,8760),multiplier=nonnegative(i.overtimeMultiplier,10);
  const ordinaryHours=(hours-breakHours)*shifts;
  const expectedGross=ordinaryHours*rate+overtime*rate*multiplier;
  const actualGross=nonnegative(i.actualGross,10000000);
  return {ordinaryHours,overtime,expectedGross,actualGross,difference:expectedGross-actualGross};
}
