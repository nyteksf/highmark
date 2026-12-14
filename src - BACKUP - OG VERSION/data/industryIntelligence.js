// OMB FY2027 Analytical Perspectives, supplied workbook ap_5_tables_4-6_fy2027.xlsx.
// All monetary values are USD millions. No contract obligations are represented.
export const itIntelligence = {
  source: 'https://www.whitehouse.gov/wp-content/uploads/2026/04/ap_5_tables_4-6_fy2027.xlsx',
  annual: [44923.907929,48746.841692,51877,55985.392295,60067.078755,65074.618662,65833.14,74454.941794,75128,67934,75692].map((amount,i)=>({year:2017+i,amount})),
  agencies: [
    ['Veterans Affairs',12176.610313],['Homeland Security',11697.750287],['Health and Human Services',9489.126],['Treasury',6202.87883],['Energy',5785.088175],['Transportation',5693.973],['Justice',4371],['State',3760.693],['Commerce',3067],['Agriculture',2641],['Social Security Administration',2503],['Interior',1772.71],['NASA',1381.39678],['Education',1270.980257],['General Services Administration',1001.063719],['Labor',758.679],['Housing and Urban Development',699.569462],['Small Business Administration',321.468952],['Environmental Protection Agency',300.967],['Army Corps of Engineers',221.37],['National Science Foundation',201.697284],['Office of Personnel Management',194.19],['Nuclear Regulatory Commission',179.954]
  ],
  cyber: [12286.56767,12454.991986,12228.078731].map((amount,i)=>({year:2025+i,amount})),
  cyberFunctions: [['Protect',3804.790345],['Detect',2790.943624],['Respond',1866.963659],['Govern',1672.388885],['Identify',1370.0612],['Recover',204.700445]],
};
