// עבודת בית 11.11.2026 – הקמת שרת HTTP ב-Node.js (מודול http מובנה בלבד, ללא Express)
// מבוסס על שלד ההתחלה שצורף למשימה, עם הרחבה של נתיבים למוצרים של חנות:
// הצגה, חיפוש, הוספה, עדכון ומחיקה.

const http = require('http');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;

// מבנה הנתונים – המוצרים נשמרים בזיכרון (אין צורך במסד נתונים)
let products = [
  { id: 1, name: 'Hammer', category: 'tools', price: 45, quantity: 12 },
  { id: 2, name: 'Screwdriver', category: 'tools', price: 20, quantity: 30 },
  { id: 3, name: 'Drill', category: 'power-tools', price: 350, quantity: 5 },
  { id: 4, name: 'Ladder', category: 'garden', price: 280, quantity: 3 },
  { id: 5, name: 'Gloves', category: 'safety', price: 25, quantity: 40 },
];
let nextId = 6;

// Helper: send a JSON response with a status code
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
  });
  res.end(JSON.stringify(data));
}

// Helper: read the request body (stream) and parse it as JSON
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (body.trim() === '') return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  // Split the request URL into path and query parameters
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const method = req.method;
  const query = url.searchParams;

  // Example route: check method + path, then send a response
  if (method === 'GET' && path === '/ping') {
    return sendJson(res, 200, {
      message: 'pong',
      time: new Date().toISOString(),
    });
  }

  // GET / – דף הבית: רשימת הנתיבים הקיימים
  if (method === 'GET' && path === '/') {
    return sendJson(res, 200, {
      message: 'Welcome to the Store HTTP Server',
      routes: [
        'GET    /ping',
        'GET    /about',
        'GET    /products',
        'GET    /products?category=tools',
        'GET    /products?minPrice=20&maxPrice=100',
        'GET    /products?search=ham',
        'GET    /products/:id',
        'POST   /products',
        'PUT    /products/:id',
        'DELETE /products/:id',
      ],
    });
  }

  // GET /about – מידע על השרת
  if (method === 'GET' && path === '/about') {
    return sendJson(res, 200, {
      project: 'HTTP server in Node.js',
      description: 'Basic web server built with the built-in http module only',
      student: 'Shelly Sher',
      productsCount: products.length,
    });
  }

  // GET /products – כל המוצרים, עם אפשרות לסינון/חיפוש דרך query string
  if (method === 'GET' && path === '/products') {
    let result = products;

    const category = query.get('category');
    const minPrice = query.get('minPrice');
    const maxPrice = query.get('maxPrice');
    const search = query.get('search');

    if (category) {
      result = result.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }
    if (minPrice !== null && minPrice !== '') {
      result = result.filter((p) => p.price >= Number(minPrice));
    }
    if (maxPrice !== null && maxPrice !== '') {
      result = result.filter((p) => p.price <= Number(maxPrice));
    }
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return sendJson(res, 200, { count: result.length, products: result });
  }

  // נתיבים עם מזהה מוצר: /products/:id
  const productMatch = path.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    const id = Number(productMatch[1]);
    if (!Number.isInteger(id)) {
      return sendJson(res, 400, { error: 'Product id must be a number' });
    }
    const index = products.findIndex((p) => p.id === id);

    // GET /products/:id – מוצר בודד
    if (method === 'GET') {
      if (index === -1) {
        return sendJson(res, 404, { error: `Product with id ${id} not found` });
      }
      return sendJson(res, 200, products[index]);
    }

    // PUT /products/:id – עדכון מוצר (הנתונים נשלחים בגוף הבקשה)
    if (method === 'PUT') {
      if (index === -1) {
        return sendJson(res, 404, { error: `Product with id ${id} not found` });
      }
      let data;
      try {
        data = await readJsonBody(req);
      } catch (err) {
        return sendJson(res, 400, { error: 'Invalid JSON body' });
      }
      const current = products[index];
      products[index] = {
        id: current.id, // המזהה לא משתנה
        name: data.name !== undefined ? data.name : current.name,
        category: data.category !== undefined ? data.category : current.category,
        price: data.price !== undefined ? Number(data.price) : current.price,
        quantity:
          data.quantity !== undefined ? Number(data.quantity) : current.quantity,
      };
      return sendJson(res, 200, {
        message: `Product ${id} updated`,
        product: products[index],
      });
    }

    // DELETE /products/:id – מחיקת מוצר
    if (method === 'DELETE') {
      if (index === -1) {
        return sendJson(res, 404, { error: `Product with id ${id} not found` });
      }
      const deleted = products.splice(index, 1)[0];
      return sendJson(res, 200, {
        message: `Product ${id} deleted`,
        product: deleted,
      });
    }
  }

  // POST /products – הוספת מוצר חדש (הנתונים נשלחים בגוף הבקשה)
  if (method === 'POST' && path === '/products') {
    let data;
    try {
      data = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, 400, { error: 'Invalid JSON body' });
    }
    if (!data.name || data.price === undefined) {
      return sendJson(res, 400, {
        error: 'Missing required fields: name, price',
      });
    }
    const newProduct = {
      id: nextId++,
      name: data.name,
      category: data.category || 'general',
      price: Number(data.price),
      quantity: data.quantity !== undefined ? Number(data.quantity) : 0,
    };
    products.push(newProduct);
    return sendJson(res, 201, {
      message: 'Product created',
      product: newProduct,
    });
  }

  // No route matched
  sendJson(res, 404, { error: 'Not Found' });
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
