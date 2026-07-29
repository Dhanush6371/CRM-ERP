export const firstNames = [
  'James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda',
  'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
  'Kenneth', 'Carol', 'Kevin', 'Amanda', 'Brian', 'Dorothy', 'George', 'Melissa',
  'Edward', 'Deborah', 'Ronald', 'Stephanie', 'Timothy', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy',
];

export const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
];

export const companyNames = [
  'Acme Corp', 'Globex Inc', 'Initech', 'Umbrella Group', 'Hooli', 'Pied Piper',
  'Stark Industries', 'Wayne Enterprises', 'Soylent Corp', 'Cyberdyne Systems',
  'Massive Dynamic', 'Aperture Science', 'Blackrock', 'Wonka Industries', 'Nakatomi',
  'Vandelay Industries', 'Pendant Publishing', 'Dunder Mifflin', 'Paper Street',
  'Tyrell Corporation', 'Weyland Corp', 'Sterling Cooper', 'Pawnee Software',
  'Jefferies Group', 'Pruis Capital', 'Vortex Data', 'Nimbus Labs', 'Cobalt Systems',
  'Helix Digital', 'Quantum Labs',
];

export const productNames = [
  'Laptop Pro 15', 'Wireless Mouse', 'Mechanical Keyboard', 'USB-C Hub', '4K Monitor',
  'Office Chair Deluxe', 'Standing Desk', 'Webcam HD', 'Headset Pro', 'Docking Station',
  'Ethernet Cable 5m', 'Surge Protector', 'Laser Printer', 'Ink Cartridge Set',
  'Filing Cabinet', 'Whiteboard Large', 'Projector 4K', 'Screen Mount', 'Tablet 10"',
  'Phone Case Premium', 'Power Bank 20K', 'Bluetooth Speaker', 'Smart Watch',
  'Fitness Tracker', 'Air Purifier', 'Coffee Machine', 'Water Dispenser', 'Microwave',
];

export const categories = [
  'Electronics', 'Furniture', 'Office Supplies', 'Accessories', 'Networking',
  'Peripherals', 'Storage', 'Software', 'Cables', 'Appliances',
];

export const locations = [
  'New York, NY', 'San Francisco, CA', 'Austin, TX', 'Seattle, WA', 'Chicago, IL',
  'Boston, MA', 'Denver, CO', 'Atlanta, GA', 'Los Angeles, CA', 'Miami, FL',
  'London, UK', 'Toronto, CA', 'Berlin, DE', 'Sydney, AU', 'Singapore',
];

export const departments = [
  'Sales', 'Engineering', 'Marketing', 'Finance', 'Human Resources',
  'Operations', 'Customer Support', 'Product', 'Legal', 'IT',
];

export function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

export function randInt(min: number, max: number, seed: number): number {
  const x = Math.sin(seed) * 10000;
  const frac = x - Math.floor(x);
  return Math.floor(min + frac * (max - min + 1));
}

export function makeEmail(name: string): string {
  return `${name.toLowerCase().replace(/\s+/g, '.')}@nexus-erp.com`;
}

export function makePhone(seed: number): string {
  return `+1 (${randInt(200, 999, seed)}) ${randInt(200, 999, seed + 1)}-${randInt(1000, 9999, seed + 2)}`;
}

export function makeAvatar(seed: number): string {
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}&backgroundColor=2563eb,7c3aed,059669,d97706,dc2626,db2777&textColor=ffffff`;
}

export function makeDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
}

export function makeFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString();
}

export function fullName(i: number): string {
  return `${pick(firstNames, i * 3 + 1)} ${pick(lastNames, i * 5 + 2)}`;
}
