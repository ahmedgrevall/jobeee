import{incomeTax as T,nationalInsurance as NI}from"./rates";

// Shared by the calculator (client) and the example table (server).
export function calcTakeHome(gross:number,pensionPct:number){
  const pension=gross*pensionPct/100; // treated as deducted before tax (net pay arrangement / salary sacrifice)
  const taxable=Math.max(0,gross-pension);
  const pa=Math.max(0,T.personalAllowance-Math.max(0,taxable-T.taperStart)/2);
  const afterPa=Math.max(0,taxable-pa);
  const basicBand=Math.min(afterPa,T.basicRateLimit);
  const addBand=Math.max(0,taxable-T.additionalThreshold);
  const higherBand=Math.max(0,afterPa-basicBand-addBand);
  const tax=basicBand*T.basic+higherBand*T.higher+addBand*T.additional;
  // NI is charged on pay after salary sacrifice; with a net pay arrangement it would be on full pay. We use full gross to stay conservative.
  const niPay=gross;
  const ni=Math.max(0,Math.min(niPay,NI.upperEarningsLimit)-NI.primaryThreshold)*NI.main+Math.max(0,niPay-NI.upperEarningsLimit)*NI.upper;
  const net=gross-pension-tax-ni;
  return{gross,pension,tax,ni,net};
}

