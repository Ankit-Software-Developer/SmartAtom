export const DUMMY_USERS = [
  { id: "u1", name: "Super Admin", email: "admin@smartatom.io", role: "SUPER_ADMIN" },
  { id: "u2", name: "Arjun User", email: "user@smartatom.io", role: "USER" },
];

export const DUMMY_STATS = {
  superadmin: {
    totalUsers: 128,
    activeUsers: 94,
    buildings: 32,
    devicesOnline: 846,
    alertsOpen: 7,
  },
};

export const DUMMY_BUILDINGS = [
  {
    id: "b1",
    name: "Skyline Residency",
    city: "Pune",
    apartments: [
      { id: "a1", name: "Apt 1204", floor: 12, devicesCount: 8 },
      { id: "a2", name: "Apt 305", floor: 3, devicesCount: 6 },
    ],
  },
  {
    id: "b2",
    name: "GreenView Towers",
    city: "Mumbai",
    apartments: [
      { id: "a3", name: "Apt 2101", floor: 21, devicesCount: 10 },
    ],
  },
];

export const DUMMY_DEVICES_BY_APT = {
  a1: [
    { id: "d1", name: "Living Room Light", location: "Living Room", type: "Light", state: "ON", powerW: 12, forgottenOn: true },
    { id: "d2", name: "Bedroom Fan", location: "Bedroom", type: "Fan", state: "OFF", powerW: 55, forgottenOn: false },
    { id: "d3", name: "Water Heater", location: "Bathroom", type: "Heater", state: "ON", powerW: 1500, forgottenOn: false },
  ],
  a2: [
    { id: "d4", name: "Kitchen Light", location: "Kitchen", type: "Light", state: "OFF", powerW: 10, forgottenOn: false },
    { id: "d5", name: "AC", location: "Bedroom", type: "AC", state: "ON", powerW: 1200, forgottenOn: true },
  ],
  a3: [
    { id: "d6", name: "Hall Light", location: "Hall", type: "Light", state: "OFF", powerW: 8, forgottenOn: false },
    { id: "d7", name: "Main Fan", location: "Hall", type: "Fan", state: "ON", powerW: 60, forgottenOn: false },
  ],
};

export function getForgottenOnDevices() {
  const result = [];
  Object.entries(DUMMY_DEVICES_BY_APT).forEach(([aptId, devices]) => {
    devices.forEach((d) => {
      if (d.forgottenOn) result.push({ ...d, apartmentId: aptId });
    });
  });
  return result;
}
