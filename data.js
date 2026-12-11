/* ------------------------------------------------------------------
   Bhavya Apartment – data file
   Used when no Google Sheet is connected (or if the sheet can't load).
   To go live from Google Sheets, paste the three "Publish to web → CSV"
   links below. See README.md.
------------------------------------------------------------------- */
window.BHAVYA_CONFIG = {
  sheets: {
    months:   "",   // CSV link of the "Months" tab
    flats:    "",   // CSV link of the "Flats" tab
    expenses: ""    // CSV link of the "Expenses" tab
  },
  admin: {
    scriptUrl: ""   // Web app URL from Google Apps Script (used only by admin.html)
  }
};

window.BHAVYA_DATA = [
  {
    month: "2026-11",
    opening: 41660,            // CHECK: notebook reads 41,660 (closing 51,490 only works with this)
    flats: [
      // flat, maintenance due, paid, date paid, old due, old paid, mode, old-dues mode
      ["G1",2000,2000,"2026-12-01",5000,5000,"UPI",""],
      ["G2",2000,0,"",0,0,"",""],
      ["G3",2000,2000,"2026-11-12",0,0,"UPI",""],
      ["G4",2000,2000,"2026-11-21",0,0,"UPI",""],
      ["G5",2000,2000,"2026-11-20",22000,5000,"UPI","UPI"],
      ["F1",2000,0,"",5000,5000,"","UPI"],
      ["F2",2000,2000,"2026-11-21",0,0,"UPI",""],
      ["F3",2000,2000,"2026-11-13",0,0,"UPI",""],
      ["F4",2000,2000,"2026-11-14",0,0,"",""],
      ["F5",2000,2000,"2026-11-30",0,0,"",""],
      ["S1",2000,2000,"2026-11-18",0,0,"",""],
      ["S2",2000,2000,"2026-11-13",0,0,"UPI",""],
      ["S3",2000,2000,"2026-11-17",0,0,"UPI",""],
      ["S4",2000,2000,"2026-11-12",0,0,"UPI",""],
      ["S5",2000,2000,"2026-11-14",1000,1000,"Cash","Cash"],
      ["T1",2000,2000,"2026-11-13",0,0,"Cash",""],
      ["T2",2000,0,"",0,0,"",""],
      ["T3",2000,2000,"2026-11-13",0,0,"Cash",""],
      ["T4",2000,2000,"2026-11-13",0,0,"Cash",""],
      ["T5",2000,0,"",0,0,"",""]
    ],
    expenses: [
      // date, item, amount, category, mode
      ["2026-11-06","Maid salary",3500,"Salaries","Cash"],
      ["2026-11-06","Diwali diyas",100,"Festival","Cash"],
      ["2026-11-07","Diwali bonus – maid",700,"Festival","Cash"],
      ["2026-11-08","Diwali bonus – staff",2000,"Festival","Cash"],
      ["2026-11-10","Staff salary",12000,"Salaries","UPI + Cash"],
      ["2026-11-13","Drain cleaning",800,"Repairs & upkeep","Cash"],
      ["2026-11-14","Camera fitting",500,"Electrical & security","UPI"],
      ["2026-11-16","Diwali lights",1380,"Festival","UPI"],
      ["2026-11-17","Cleaning items and drainage disposal",600,"Repairs & upkeep","UPI"],
      ["2026-11-18","Motor repair",500,"Repairs & upkeep","Cash"],
      ["2026-11-22","Drain repair",1500,"Repairs & upkeep","Cash"],
      ["2026-11-22","Plumbing material",800,"Repairs & upkeep","Cash"],
      ["2026-11-23","Drain pipe charge",1500,"Repairs & upkeep","Cash"],
      ["2026-11-24","Electrical work",300,"Electrical & security","UPI"],
      ["2026-11-27","Electricity bill",8190,"Electrical & security","Card"],
      ["2026-11-30","Entry to be confirmed (notebook total is ₹3,800 higher than the lines)",3800,"To be confirmed",""]
    ]
  }
];
