// FILE: script_bot/config/rss_sources.js
const RSS_SOURCES = [
    // ==========================================
    // 1. VIỆT NAM (Tham khảo cá nhân, dẫn link gốc)
    // ==========================================
    { id: "vnexpress_world", name: "VnExpress", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["general", "world"], type: "newspaper", priority: 10, credibility: 9, max_items: 10, rss: "https://vnexpress.net/rss/the-gioi.rss", homepage: "https://vnexpress.net", enabled: true },
    { id: "vnexpress_biz", name: "VnExpress Kinh Doanh", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["economy", "finance", "markets"], type: "economic_news", priority: 10, credibility: 9, max_items: 10, rss: "https://vnexpress.net/rss/kinh-doanh.rss", homepage: "https://vnexpress.net", enabled: true },
    { id: "tuoitre_world", name: "Tuổi Trẻ", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["general", "world"], type: "newspaper", priority: 9, credibility: 9, max_items: 8, rss: "https://tuoitre.vn/rss/the-gioi.rss", homepage: "https://tuoitre.vn", enabled: true },
    { id: "vtv_news", name: "VTV News", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["general", "politics"], type: "state_media", priority: 9, credibility: 9, max_items: 8, rss: "https://vtv.vn/rss/the-gioi.rss", homepage: "https://vtv.vn", enabled: true },
    { id: "cafef_home", name: "CafeF", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["economy", "finance", "markets"], type: "economic_news", priority: 9, credibility: 8, max_items: 8, rss: "https://cafef.vn/tin-moi-nhat.rss", homepage: "https://cafef.vn", enabled: true },

    // ==========================================
    // 2. KINH TẾ - TÀI CHÍNH QUỐC TẾ
    // ==========================================
    { id: "bloomberg_world", name: "Bloomberg", country: "USA", region: "Global", language: "en", category: ["economy", "finance", "markets"], type: "economic_news", priority: 10, credibility: 10, max_items: 10, rss: "https://feeds.bloomberg.com/markets/news.rss", homepage: "https://www.bloomberg.com", enabled: true },
    { id: "cnbc_finance", name: "CNBC", country: "USA", region: "Global", language: "en", category: ["economy", "finance", "markets"], type: "economic_news", priority: 10, credibility: 9, max_items: 10, rss: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664", homepage: "https://www.cnbc.com", enabled: true },
    { id: "nikkei_asia", name: "Nikkei Asia", country: "Japan", region: "East Asia", language: "en", category: ["economy", "finance", "business"], type: "economic_news", priority: 10, credibility: 10, max_items: 8, rss: "https://asia.nikkei.com/rss/feed/nar", homepage: "https://asia.nikkei.com", enabled: true },
    { id: "adb_news", name: "Asian Development Bank", country: "Global", region: "Global", language: "en", category: ["economy", "finance"], type: "international_org", priority: 9, credibility: 10, max_items: 5, rss: "https://www.adb.org/rss/news", homepage: "https://www.adb.org", enabled: true },

    // ==========================================
    // 3. CHÍNH TRỊ - AN NINH - ĐỊA CHÍNH TRỊ
    // ==========================================
    { id: "npr_world", name: "NPR World", country: "USA", region: "Global", language: "en", category: ["world", "politics", "diplomacy"], type: "news_agency", priority: 10, credibility: 10, max_items: 10, rss: "https://feeds.npr.org/1004/rss.xml", homepage: "https://www.npr.org", enabled: true },
    { id: "cna_asia", name: "CNA", country: "Singapore", region: "Southeast Asia", language: "en", category: ["world", "politics", "asia"], type: "news_agency", priority: 10, credibility: 9, max_items: 10, rss: "https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml&category=6511", homepage: "https://www.channelnewsasia.com", enabled: true },
    { id: "dw_germany", name: "DW", country: "Germany", region: "Europe", language: "en", category: ["world", "politics", "security"], type: "state_media", priority: 9, credibility: 9, max_items: 8, rss: "https://rss.dw.com/rdf/rss-en-world", homepage: "https://www.dw.com", enabled: true },
    { id: "aljazeera_me", name: "Al Jazeera", country: "Qatar", region: "Middle East", language: "en", category: ["world", "conflict", "security"], type: "state_media", priority: 9, credibility: 9, max_items: 8, rss: "https://www.aljazeera.com/xml/rss/all.xml", homepage: "https://www.aljazeera.com", enabled: true },

    // ==========================================
    // 4. KHOA HỌC - Y TẾ - ĐỊA LÝ - MÔI TRƯỜNG - LỊCH SỬ
    // ==========================================
    { id: "nature_journal", name: "Nature", country: "UK", region: "Global", language: "en", category: ["science", "research"], type: "science_news", priority: 10, credibility: 10, max_items: 6, rss: "https://www.nature.com/nature.rss", homepage: "https://www.nature.com", enabled: true },
    { id: "science_daily", name: "ScienceDaily", country: "USA", region: "Global", language: "en", category: ["science", "research"], type: "science_news", priority: 9, credibility: 9, max_items: 8, rss: "https://www.sciencedaily.com/rss/all.xml", homepage: "https://www.sciencedaily.com", enabled: true },
    { id: "mit_science", name: "MIT News", country: "USA", region: "Global", language: "en", category: ["science", "technology"], type: "science_news", priority: 10, credibility: 10, max_items: 6, rss: "https://news.mit.edu/rss/feed", homepage: "https://news.mit.edu", enabled: true },
    { id: "who_news", name: "WHO", country: "Global", region: "Global", language: "en", category: ["health", "science"], type: "international_org", priority: 9, credibility: 10, max_items: 5, rss: "https://www.who.int/rss-feeds/news-english.xml", homepage: "https://www.who.int", enabled: true },
    { id: "mongabay_env", name: "Mongabay", country: "USA", region: "Global", language: "en", category: ["environment", "climate"], type: "science_news", priority: 9, credibility: 9, max_items: 6, rss: "https://news.mongabay.com/feed/", homepage: "https://news.mongabay.com", enabled: true },
    { id: "smithsonian", name: "Smithsonian Magazine", country: "USA", region: "Global", language: "en", category: ["culture", "history", "science"], type: "magazine", priority: 9, credibility: 10, max_items: 6, rss: "https://www.smithsonianmag.com/rss/latest_articles/", homepage: "https://www.smithsonianmag.com", enabled: true },

    // ==========================================
    // 5. CÔNG NGHỆ - AI - AN NINH MẠNG
    // ==========================================
    { id: "techcrunch", name: "TechCrunch", country: "USA", region: "Global", language: "en", category: ["technology", "startups", "ai"], type: "tech_news", priority: 10, credibility: 9, max_items: 10, rss: "https://techcrunch.com/feed/", homepage: "https://techcrunch.com", enabled: true },
    { id: "theverge", name: "The Verge", country: "USA", region: "Global", language: "en", category: ["technology", "consumer"], type: "tech_news", priority: 9, credibility: 9, max_items: 8, rss: "https://www.theverge.com/rss/index.xml", homepage: "https://www.theverge.com", enabled: true },
    { id: "arstechnica", name: "Ars Technica", country: "USA", region: "Global", language: "en", category: ["technology", "science"], type: "tech_news", priority: 9, credibility: 10, max_items: 8, rss: "http://feeds.arstechnica.com/arstechnica/index", homepage: "https://arstechnica.com", enabled: true },
    { id: "openai_blog", name: "OpenAI News", country: "USA", region: "Global", language: "en", category: ["ai", "technology"], type: "tech_news", priority: 10, credibility: 10, max_items: 5, rss: "https://openai.com/blog/rss.xml", homepage: "https://openai.com", enabled: true },
    { id: "thehackernews", name: "The Hacker News", country: "Global", region: "Global", language: "en", category: ["cybersecurity", "technology"], type: "tech_news", priority: 9, credibility: 9, max_items: 6, rss: "https://feeds.feedburner.com/TheHackersNews", homepage: "https://thehackernews.com", enabled: true }
];

module.exports = { RSS_SOURCES };
