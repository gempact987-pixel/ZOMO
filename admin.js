// Admin Dashboard logic for Orders, Inventory, Users

function loadJSON(key, def) {
  try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

// Tabs
const tabOrders = document.getElementById('tab-orders');
const tabInventory = document.getElementById('tab-inventory');
const tabUsers = document.getElementById('tab-users');
const ordersView = document.getElementById('orders-view');
const inventoryView = document.getElementById('inventory-view');
const usersView = document.getElementById('users-view');

function showView(view) {
  [ordersView, inventoryView, usersView].forEach(v => v.classList.add('hidden'));
  view.classList.remove('hidden');
  // Button states
  [tabOrders, tabInventory, tabUsers].forEach(btn => {
    btn.classList.remove('bg-pink-500','text-white');
    btn.classList.add('bg-gray-100','text-gray-700');
  });
  const map = new Map([[ordersView, tabOrders],[inventoryView, tabInventory],[usersView, tabUsers]]);
  const activeBtn = map.get(view);
  activeBtn.classList.remove('bg-gray-100','text-gray-700');
  activeBtn.classList.add('bg-pink-500','text-white');
}

tabOrders?.addEventListener('click', () => showView(ordersView));
tabInventory?.addEventListener('click', () => showView(inventoryView));
tabUsers?.addEventListener('click', () => showView(usersView));

// Orders
const ordersTbody = document.getElementById('orders-tbody');
const seedOrdersBtn = document.getElementById('seed-orders');

function renderOrders() {
  const orders = loadJSON('orders', []);
  ordersTbody.innerHTML = '';
  orders.forEach(order => {
    const tr = document.createElement('tr');
    tr.className = 'border-t';
    const itemsCount = (order.items || []).reduce((acc, it) => acc + (it.quantity||0), 0);
    tr.innerHTML = `
      <td class="p-2 font-mono">#${order.id}</td>
      <td class="p-2">${new Date(order.date).toLocaleString()}</td>
      <td class="p-2">${itemsCount} items</td>
      <td class="p-2 font-semibold text-pink-600">₹${order.total || 0}</td>
      <td class="p-2"><span class="px-2 py-1 rounded text-sm ${order.status==='Completed'?'bg-green-100 text-green-700':order.status==='Cancelled'?'bg-red-100 text-red-700':'bg-yellow-100 text-yellow-700'}">${order.status}</span></td>
      <td class="p-2">
        <button class="px-2 py-1 text-sm bg-green-100 text-green-700 rounded mark-complete" data-id="${order.id}">Complete</button>
        <button class="ml-2 px-2 py-1 text-sm bg-red-100 text-red-700 rounded mark-cancel" data-id="${order.id}">Cancel</button>
      </td>`;
    ordersTbody.appendChild(tr);
  });
}

ordersTbody?.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  const id = t.getAttribute('data-id');
  if (!id) return;
  const orders = loadJSON('orders', []);
  const found = orders.find(o => String(o.id) === String(id));
  if (!found) return;
  if (t.classList.contains('mark-complete')) found.status = 'Completed';
  if (t.classList.contains('mark-cancel')) found.status = 'Cancelled';
  saveJSON('orders', orders);
  renderOrders();
});

seedOrdersBtn?.addEventListener('click', () => {
  const sample = [
    { id: Date.now(), date: Date.now(), status: 'Pending', items: [{name:'Samosa',quantity:2,price:20}], total: 40 },
    { id: Date.now()+1, date: Date.now(), status: 'Pending', items: [{name:'Red Velvet',quantity:1,price:340}], total: 340 }
  ];
  const current = loadJSON('orders', []);
  saveJSON('orders', current.concat(sample));
  renderOrders();
});

// Inventory
const inventoryTbody = document.getElementById('inventory-tbody');
const seedInventoryBtn = document.getElementById('seed-inventory');

function renderInventory() {
  const inv = loadJSON('inventory', []);
  inventoryTbody.innerHTML = '';
  inv.forEach((it, idx) => {
    const tr = document.createElement('tr');
    tr.className = 'border-t';
    tr.innerHTML = `
      <td class="p-2">${it.name}</td>
      <td class="p-2">₹${it.price}</td>
      <td class="p-2">${it.stock}</td>
      <td class="p-2">
        <button class="px-2 py-1 text-sm bg-gray-100 rounded inv-minus" data-idx="${idx}">-</button>
        <button class="ml-2 px-2 py-1 text-sm bg-gray-100 rounded inv-plus" data-idx="${idx}">+</button>
      </td>`;
    inventoryTbody.appendChild(tr);
  });
}

inventoryTbody?.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  const idx = t.getAttribute('data-idx');
  if (idx == null) return;
  const inv = loadJSON('inventory', []);
  const i = parseInt(idx,10);
  if (t.classList.contains('inv-minus')) inv[i].stock = Math.max(0, inv[i].stock - 1);
  if (t.classList.contains('inv-plus')) inv[i].stock = inv[i].stock + 1;
  saveJSON('inventory', inv);
  renderInventory();
});

seedInventoryBtn?.addEventListener('click', () => {
  const sample = [
    { name:'Samosa', price:20, stock:50 },
    { name:'Red Velvet', price:340, stock:12 },
    { name:'Pineapple Cake', price:300, stock:20 },
    { name:'Paneer Butter Masala', price:180, stock:8 }
  ];
  saveJSON('inventory', sample);
  renderInventory();
});

// Users
const usersTbody = document.getElementById('users-tbody');
const seedUsersBtn = document.getElementById('seed-users');

function renderUsers() {
  const users = loadJSON('users', []);
  usersTbody.innerHTML = '';
  users.forEach(u => {
    const tr = document.createElement('tr');
    tr.className = 'border-t';
    tr.innerHTML = `
      <td class="p-2">${u.name}</td>
      <td class="p-2">${u.email}</td>
      <td class="p-2">${u.phone}</td>`;
    usersTbody.appendChild(tr);
  });
}

seedUsersBtn?.addEventListener('click', () => {
  const sample = [
    { name:'Rahul Sharma', email:'rahul@example.com', phone:'+91 98765 43210' },
    { name:'Anita Verma', email:'anita@example.com', phone:'+91 91234 56789' }
  ];
  saveJSON('users', sample);
  renderUsers();
});

// Initial render
renderOrders();
renderInventory();
renderUsers();
showView(ordersView);