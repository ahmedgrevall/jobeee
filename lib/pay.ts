import {incomeTax as T,nationalInsurance as NI} from "./rates";
export type PensionBasis="full"|"qualifying";
export type PensionMethod="net-pay"|"salary-sacrifice";
export function calcTakeHome(gross:number,pensionPct:number,basis:PensionBasis="full",method:PensionMethod="net-pay"){
  gross=Number.isFinite(gross)?Math.max(0,gross):0;
  const percent=Number.isFinite(pensionPct)?Math.min(100,Math.max(0,pensionPct)):0;
  const pensionable=basis==="qualifying"?Math.max(0,Math.min(gross,50270)-6240):gross;
  const pension=pensionable*percent/100;
  const taxable=Math.max(0,gross-pension);
  const pa=Math.max(0,T.personalAllowance-Math.max(0,taxable-T.taperStart)/2);
  const afterPa=Math.max(0,taxable-pa);
  const basicBand=Math.min(afterPa,T.basicRateLimit);
  const addBand=Math.max(0,taxable-T.additionalThreshold);
  const higherBand=Math.max(0,afterPa-basicBand-addBand);
  const tax=basicBand*T.basic+higherBand*T.higher+addBand*T.additional;
  const niPay=method==="salary-sacrifice"?taxable:gross;
  const ni=Math.max(0,Math.min(niPay,NI.upperEarningsLimit)-NI.primaryThreshold)*NI.main+Math.max(0,niPay-NI.upperEarningsLimit)*NI.upper;
  return {gross,pension,tax,ni,net:gross-pension-tax-ni};
}
