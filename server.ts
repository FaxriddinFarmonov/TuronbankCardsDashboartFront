import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to log requests (useful for debugging)
  app.use((req, res, next) => {
    console.log(`[Proxy Server] ${req.method} ${req.url}`);
    next();
  });

  // Enable JSON parsing
  app.use(express.json());

  // High-fidelity fallback mocks in case target API is offline or returns error
  const MOCKS: Record<string, any> = {
    'dashboard/': {
      "virtual_cards": { "percent": 19.83 },
      "uzs": { "cards_count": 562255 },
      "usd": { "cards_count": 13751 }
    },
    'head-office-activity/': {
      "head_offices": [
        { "head_office": "Тошкент шахар", "active_cards": 219945, "total_cards": 272324, "percentage": 38.2 },
        { "head_office": "Бошқа", "active_cards": 24345, "total_cards": 59215, "percentage": 4.2 },
        { "head_office": "Наманган", "active_cards": 19233, "total_cards": 25896, "percentage": 3.3 },
        { "head_office": "Бухоро", "active_cards": 15026, "total_cards": 22674, "percentage": 2.6 },
        { "head_office": "Хорезм", "active_cards": 14560, "total_cards": 18360, "percentage": 2.5 },
        { "head_office": "Респ. Каракалпакстан", "active_cards": 14327, "total_cards": 20083, "percentage": 2.5 },
        { "head_office": "Навои", "active_cards": 13678, "total_cards": 16778, "percentage": 2.4 },
        { "head_office": "Джизак", "active_cards": 11816, "total_cards": 16955, "percentage": 2.1 },
        { "head_office": "Самарканд", "active_cards": 11538, "total_cards": 20086, "percentage": 2.0 },
        { "head_office": "Фергана", "active_cards": 11506, "total_cards": 23071, "percentage": 2.0 },
        { "head_office": "Андижан", "active_cards": 11099, "total_cards": 15096, "percentage": 1.9 },
        { "head_office": "Кашкадаря", "active_cards": 11011, "total_cards": 27264, "percentage": 1.9 },
        { "head_office": "Сырдаря", "active_cards": 10616, "total_cards": 14374, "percentage": 1.8 },
        { "head_office": "Сурхандаря", "active_cards": 6458, "total_cards": 17533, "percentage": 1.1 },
        { "head_office": "Тошкент вил.", "active_cards": 2280, "total_cards": 6295, "percentage": 0.4 }
      ]
    },
    'card-type-statistics/': {
      "card_types": [
        { "card_type": "HUMO", "percentage": 56.37 },
        { "card_type": "UZCARD", "percentage": 41.19 },
        { "card_type": "VISA", "percentage": 1.78 },
        { "card_type": "MASTER CARD", "percentage": 0.66 }
      ]
    },
    'analytics/': {
      "client_type_statistics": [
        { "client_type": "Физ. лицо", "cards_count": 571294, "percentage": 99.18 },
        { "client_type": "ИП", "cards_count": 4294, "percentage": 0.75 },
        { "client_type": "Юр. лицо", "cards_count": 418, "percentage": 0.07 }
      ],
      "card_status_statistics": [
        { "card_status": "Активирована", "cards_count": 397438, "percentage": 69.0 },
        { "card_status": "Карта выпущена", "cards_count": 149805, "percentage": 26.01 },
        { "card_status": "Блокирована", "cards_count": 27438, "percentage": 4.76 },
        { "card_status": "Ожидает активации", "cards_count": 1325, "percentage": 0.23 }
      ],
      "resident_statistics": [
        { "resident_status": "1", "cards_count": 574964, "percentage": 99.82 },
        { "resident_status": "2", "cards_count": 1042, "percentage": 0.18, "title": "Norezident" }
      ]
    },
    'balance-statistics/': {
      "statistics": [
        { "category": "100 mln dan yuqori", "percentage": 12.4 },
        { "category": "10 mln - 100 mln", "percentage": 20.7 },
        { "category": "1 mln - 10 mln", "percentage": 28.9 },
        { "category": "100 ming - 1 mln", "percentage": 25.3 },
        { "category": "0 - 100 ming", "percentage": 12.7 }
      ]
    },
    'activity-period-statistics/': {
      "statistics": [
        { "period": "0 - 30 kun", "percentage": 32.8 },
        { "period": "30 - 90 kun", "percentage": 15.2 },
        { "period": "90 - 180 kun", "percentage": 22.0 },
        { "period": "180 kundan ortiq", "percentage": 30.0 }
      ]
    },
    'card-category-statistics/': {
      "statistics": [
        { "category": "Физ-карта", "cards_count": 310026, "percentage": 53.82 },
        { "category": "Виртуальная", "cards_count": 114203, "percentage": 19.83 },
        { "category": "Зарплатная", "cards_count": 145755, "percentage": 25.3 },
        { "category": "Юр. лицо", "cards_count": 4294, "percentage": 0.75 },
        { "category": "Пенсионная", "cards_count": 1310, "percentage": 0.23 },
        { "category": "ИП", "cards_count": 418, "percentage": 0.07 }
      ]
    },
    'expire-cards/': {
      "statistics": [
        { "period": "0-30 days", "count": 5018, "percent": 0.87 },
        { "period": "30-60 days", "count": 5133, "percent": 0.89 },
        { "period": "60-90 days", "count": 6415, "percent": 1.11 },
        { "period": "overdue", "count": 0, "percent": 0 }
      ]
    },
    'monthly-issued-cards/': {
      "monthly_cards": {
        "Yanvar": 8898,
        "Fevral": 7992,
        "Mart": 8638,
        "Aprel": 13534,
        "May": 2055,
        "Iyun": 0,
        "Iyul": 0,
        "Avgust": 0,
        "Sentabr": 0,
        "Oktabr": 0,
        "Noyabr": 0,
        "Dekabr": 0
      }
    },
    'branch-dashboard/': {
      "branches": [
        {
          "head_office": "Toshkent shahar",
          "total_cards": 192130,
          "active_cards": 28820,
          "active_percentage": 15.0,
          "balances": { "uzs": 70477156760, "usd": 878347 },
          "dormant": { "count": 163310, "percentage": 85.0, "uzs_cards": 157717, "usd_cards": 5593 },
          "card_types": {
            "HUMO": { "total": 128388, "active": 19258 },
            "UZCARD": { "total": 53928, "active": 8089 },
            "VISA": { "total": 4513, "active": 677 },
            "MASTER_CARD": { "total": 2310, "active": 346 }
          }
        },
        {
          "head_office": "Mirzo Ulugbek",
          "total_cards": 33402,
          "active_cards": 14332,
          "active_percentage": 42.9,
          "balances": { "uzs": 18027007669, "usd": 76964 },
          "dormant": { "count": 19070, "percentage": 57.1, "uzs_cards": 18324, "usd_cards": 746 },
          "card_types": {
            "HUMO": { "total": 12785, "active": 5485 },
            "UZCARD": { "total": 18335, "active": 7866 },
            "VISA": { "total": 670, "active": 287 },
            "MASTER_CARD": { "total": 136, "active": 58 }
          }
        },
        {
          "head_office": "Namangan",
          "total_cards": 27585,
          "active_cards": 12967,
          "active_percentage": 47.0,
          "balances": { "uzs": 13656445869, "usd": 31215 },
          "dormant": { "count": 14618, "percentage": 53.0, "uzs_cards": 14000, "usd_cards": 618 },
          "card_types": {
            "HUMO": { "total": 14471, "active": 6811 },
            "UZCARD": { "total": 10209, "active": 4805 },
            "VISA": { "total": 177, "active": 83 },
            "MASTER_CARD": { "total": 36, "active": 17 }
          }
        }
      ]
    }
  };

  // API Proxy endpoint to safely query ngrok backend with proper headers
  app.get('/api/proxy/*', async (req, res) => {
    const endpointPath = req.params[0] || '';
    const queryParams = new URLSearchParams(req.query as any).toString();
    const targetUrl = `https://flashily-coastal-feel.ngrok-free.dev/api/${endpointPath}${queryParams ? '?' + queryParams : ''}`;
    
    // Normalize endpoint key to look up in the MOCKS dictionary
    const normalizedKey = endpointPath.endsWith('/') ? endpointPath : `${endpointPath}/`;

    try {
      const response = await fetch(targetUrl, {
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
        }
      });
      
      if (!response.ok) {
        throw new Error(`External API responded with status ${response.status}`);
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.warn(`[Proxy Warning - Falling back to local dataset] Fetch to ${targetUrl} failed / offline:`, error.message);
      
      // Look up candidate answers in high-fidelity backups
      const fallbackData = MOCKS[normalizedKey] || MOCKS[endpointPath];
      if (fallbackData) {
        res.json(fallbackData);
      } else {
        res.status(200).json({ error: error.message || 'Internal Proxy Error', isFallback: true });
      }
    }
  });

  // Vite development or production static asset server
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Proxy server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Server Fail] Critical failure starting the server:', err);
});
