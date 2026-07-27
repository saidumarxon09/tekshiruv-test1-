// Simulated Database using LocalStorage for Gusto Fast Food App

const DEFAULT_ITEMS = [
  {
    id: "item-1",
    name: "Classic Cheeseburger",
    price: 35000,
    category: "Burgers",
    description: "Sershira mol go'shti kotleti, erigan cheddar pishlog'i, marinadlangan bodring va maxsus sous.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "item-2",
    name: "Double Gusto Burger",
    price: 55000,
    category: "Burgers",
    description: "Ikkitalik mol go'shti kotleti, ikki karra cheddar, qarsildoq piyoz va chekilgan BBQ sous.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "item-3",
    name: "Pepperoni Supreme Pizza",
    price: 65000,
    category: "Pizzas",
    description: "Yuqori sifatli pepperoni kolbasasi, mozzarella pishlog'i, oregano va italyancha tomat sousi.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "item-4",
    name: "Quattro Formaggi (To'rt Pishloq)",
    price: 75000,
    category: "Pizzas",
    description: "Mozzarella, parmesan, cheddar va ko'k pishloqli (Gorgonzola) qaymoqli oq sousli pizza.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "item-5",
    name: "Muzdek Limonli Choy",
    price: 15000,
    category: "Drinks",
    description: "Yangi damlangan qora choy, limon sharbati, yalpiz va muz bo'laklari bilan.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "item-6",
    name: "Coca-Cola Zero",
    price: 10000,
    category: "Drinks",
    description: "0.5L shisha idishda, muzdek holda tortiq qilinadi.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "item-7",
    name: "Shokoladli Lava Cake",
    price: 25000,
    category: "Desserts",
    description: "Ichidan issiq shokolad oqib chiquvchi keks, ustiga shakar kukuni va muzqaymoq bilan.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "item-8",
    name: "Qulupnayli Vafli",
    price: 30000,
    category: "Desserts",
    description: "Qarsildoq vafli, yangi qulupnaylar, shokoladli krem va qaymoq bilan bezatilgan.",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=600&q=80"
  }
];

export const initDB = () => {
  if (!localStorage.getItem("gusto_items")) {
    localStorage.setItem("gusto_items", JSON.stringify(DEFAULT_ITEMS));
  }
  if (!localStorage.getItem("gusto_users")) {
    localStorage.setItem("gusto_users", JSON.stringify([]));
  }
  if (!localStorage.getItem("gusto_orders")) {
    localStorage.setItem("gusto_orders", JSON.stringify([]));
  }
};

export const getItems = () => {
  initDB();
  return JSON.parse(localStorage.getItem("gusto_items"));
};

export const saveItems = (items) => {
  localStorage.setItem("gusto_items", JSON.stringify(items));
};

export const getUsers = () => {
  initDB();
  return JSON.parse(localStorage.getItem("gusto_users"));
};

export const registerUser = (name, phone, location) => {
  initDB();
  const users = getUsers();
  const existingUser = users.find(u => u.phone === phone);
  
  if (existingUser) {
    return { success: false, message: "Ushbu telefon raqam allaqachon ro'yxatdan o'tgan!" };
  }

  const newUser = {
    id: "user-" + Date.now(),
    name,
    phone,
    location,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem("gusto_users", JSON.stringify(users));
  localStorage.setItem("gusto_logged_in_user", JSON.stringify(newUser));
  return { success: true, user: newUser };
};

export const loginUser = (phone) => {
  initDB();
  const users = getUsers();
  const user = users.find(u => u.phone === phone);

  if (!user) {
    return { success: false, message: "Bunday telefon raqam topilmadi. Ro'yxatdan o'ting!" };
  }

  localStorage.setItem("gusto_logged_in_user", JSON.stringify(user));
  return { success: true, user };
};

export const getLoggedInUser = () => {
  const userStr = localStorage.getItem("gusto_logged_in_user");
  return userStr ? JSON.parse(userStr) : null;
};

export const logoutUser = () => {
  localStorage.removeItem("gusto_logged_in_user");
};

export const getOrders = () => {
  initDB();
  return JSON.parse(localStorage.getItem("gusto_orders"));
};

export const placeOrder = (user, cartItems, totalAmount) => {
  initDB();
  const orders = getOrders();
  
  const newOrder = {
    id: "order-" + Math.floor(1000 + Math.random() * 9000), // 4 digit order ID
    user: {
      id: user.id,
      name: user.name,
      phone: user.phone,
      location: user.location
    },
    items: cartItems,
    total: totalAmount,
    status: "Tayyorlanmoqda", // Default status: Tayyorlanmoqda, Yo'lda, Yetkazildi, Bekor qilindi
    createdAt: new Date().toISOString()
  };

  orders.unshift(newOrder); // Add to the top
  localStorage.setItem("gusto_orders", JSON.stringify(orders));
  return newOrder;
};

export const updateOrderStatus = (orderId, newStatus) => {
  const orders = getOrders();
  const updatedOrders = orders.map(order => {
    if (order.id === orderId) {
      return { ...order, status: newStatus };
    }
    return order;
  });
  localStorage.setItem("gusto_orders", JSON.stringify(updatedOrders));
  return updatedOrders;
};

export const deleteItem = (itemId) => {
  const items = getItems();
  const updatedItems = items.filter(item => item.id !== itemId);
  saveItems(updatedItems);
  return updatedItems;
};

export const addItem = (item) => {
  const items = getItems();
  const newItem = {
    ...item,
    id: "item-" + Date.now()
  };
  items.push(newItem);
  saveItems(items);
  return items;
};

export const editItem = (updatedItem) => {
  const items = getItems();
  const updatedItems = items.map(item => item.id === updatedItem.id ? updatedItem : item);
  saveItems(updatedItems);
  return updatedItems;
};
