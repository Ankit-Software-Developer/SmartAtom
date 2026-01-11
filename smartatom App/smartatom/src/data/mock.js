export const HOME = {
  name: 'Green Valley Apartment',
  address: 'Tower B • Floor 12 • Unit 1208',
};

export const ROOMS = [
  { id: 'r1', name: 'Living Room', icon: 'home-outline', devices: ['d1','d2','d3'] },
  { id: 'r2', name: 'Bedroom', icon: 'bed-outline', devices: ['d4','d5'] },
  { id: 'r3', name: 'Kitchen', icon: 'restaurant-outline', devices: ['d6'] },
  { id: 'r4', name: 'Bathroom', icon: 'water-outline', devices: ['d7'] },
];

export const DEVICES = [
  { id:'d1', name:'Ceiling Lights', type:'light', roomId:'r1', online:true, on:true, powerW:28, todayKwh:0.4, icon:'bulb-outline' },
  { id:'d2', name:'Smart TV', type:'tv', roomId:'r1', online:true, on:false, powerW:110, todayKwh:1.2, icon:'tv-outline' },
  { id:'d3', name:'AC Split Unit', type:'ac', roomId:'r1', online:true, on:true, powerW:820, todayKwh:4.8, icon:'snow-outline', mode:'Cool', temp:24 },
  { id:'d4', name:'Bedside Lamp', type:'light', roomId:'r2', online:true, on:false, powerW:9, todayKwh:0.1, icon:'bulb-outline' },
  { id:'d5', name:'Air Purifier', type:'appliance', roomId:'r2', online:false, on:false, powerW:45, todayKwh:0.0, icon:'leaf-outline' },
  { id:'d6', name:'Water Heater', type:'heater', roomId:'r3', online:true, on:false, powerW:1500, todayKwh:2.1, icon:'flame-outline' },
  { id:'d7', name:'Exhaust Fan', type:'fan', roomId:'r4', online:true, on:true, powerW:18, todayKwh:0.3, icon:'sync-outline' },
];

export const ALERTS = [
  { id:'a1', title:'Energy spike detected', detail:'AC Split Unit is consuming above normal', severity:'medium', time:'12 min ago' },
  { id:'a2', title:'Device offline', detail:'Air Purifier is offline', severity:'high', time:'48 min ago' },
  { id:'a3', title:'Schedule executed', detail:'Living Room lights turned off', severity:'low', time:'2 hours ago' },
];

export const ENERGY = {
  todayKwh: 9.6,
  costToday: 3.12,
  savingsMonthPct: 18,
  bars: [
    { t:'00', v:0.2 }, { t:'04', v:0.4 }, { t:'08', v:1.4 },
    { t:'12', v:2.2 }, { t:'16', v:3.0 }, { t:'20', v:2.4 },
  ],
  breakdown: [
    { label:'AC', pct:52 },
    { label:'Heater', pct:22 },
    { label:'TV', pct:14 },
    { label:'Lights', pct:12 },
  ]
};

export const AUTOMATIONS = [
  { id:'s1', name:'Good Night', desc:'Turn off all lights, set AC to 26°C', enabled:true, when:'Daily • 11:30 PM', icon:'moon-outline' },
  { id:'s2', name:'Away Mode', desc:'Turn off high-load devices', enabled:false, when:'Manual', icon:'walk-outline' },
  { id:'s3', name:'Morning Routine', desc:'Turn on kitchen lights + heater', enabled:true, when:'Weekdays • 7:15 AM', icon:'sunny-outline' },
];
