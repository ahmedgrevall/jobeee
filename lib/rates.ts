// UK employment and pay rates. ONE place to update each April: the calculators and the rates page read from here.
export const ratesReviewed="2026-11-27";
export const taxYear="2026/27";

export const minimumWage={
  current:{from:"1 April 2026",rows:[["21 and over (National Living Wage)",12.71],["18 to 20",10.85],["16 to 17",8.00],["Apprentice",8.00]] as [string,number][]},
  next:{from:"1 April 2027",rows:[["21 and over (National Living Wage)",13.21],["18 to 20",11.27],["16 to 17",8.31],["Apprentice",8.31]] as [string,number][]},
  source:"https://www.gov.uk/national-minimum-wage-rates"
};

// Income tax for England, Wales and Northern Ireland (Scotland sets its own bands).
export const incomeTax={personalAllowance:12570,taperStart:100000,basicRateLimit:37700,additionalThreshold:125140,basic:0.2,higher:0.4,additional:0.45,source:"https://www.gov.uk/income-tax-rates"};
// Employee Class 1 National Insurance (category A).
export const nationalInsurance={primaryThreshold:12570,upperEarningsLimit:50270,main:0.08,upper:0.02,source:"https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027"};

export const statutoryPay={
  ssp:{weekly:123.25,rule:"£123.25 a week or 80% of average weekly earnings, whichever is lower, from the first day of sickness (since 6 April 2026)",source:"https://www.gov.uk/statutory-sick-pay"},
  maternityEtc:{weekly:194.32,source:"https://www.gov.uk/maternity-pay-leave"},
};

// Great Britain. Northern Ireland has a different weekly cap.
export const redundancy={weeklyCap:751,maxYears:20,maxPayment:22530,minYears:2,source:"https://www.gov.uk/redundant-your-rights/redundancy-pay"};

export const holiday={weeks:5.6,capDays:28,source:"https://www.gov.uk/holiday-entitlement-rights"};

export const sia={licenceFee:204,source:"https://www.gov.uk/government/organisations/security-industry-authority"};

export const gbp=(n:number,dp=2)=>`${n<0?"−":""}£${Math.abs(n).toLocaleString("en-GB",{minimumFractionDigits:dp,maximumFractionDigits:dp})}`;
