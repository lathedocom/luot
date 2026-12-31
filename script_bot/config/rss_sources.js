// FILE: script_bot/config/rss_sources.js
const RSS_SOURCES = [
    // ==========================================
    // 1. VIỆT NAM (Kinh tế, Tài chính, Chính trị, Khoa học, Sinh hoạt)
    // ==========================================
    { id: "vnexpress_thoisu", name: "VnExpress Thời Sự", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["politics", "policy", "society"], type: "newspaper", priority: 10, credibility: 9, max_items: 8, rss: "https://vnexpress.net/rss/thoi-su.rss", homepage: "https://vnexpress.net", enabled: true },
    { id: "vnexpress_biz", name: "VnExpress Kinh Doanh", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["economy", "finance", "markets"], type: "economic_news", priority: 10, credibility: 9, max_items: 8, rss: "https://vnexpress.net/rss/kinh-doanh.rss", homepage: "https://vnexpress.net", enabled: true },
    { id: "vnexpress_life", name: "VnExpress Đời Sống", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["society", "life", "consumer"], type: "newspaper", priority: 9, credibility: 9, max_items: 6, rss: "https://vnexpress.net/rss/gia-dinh.rss", homepage: "https://vnexpress.net", enabled: true },
    { id: "vnexpress_sci", name: "VnExpress Khoa Học", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["science", "tech", "environment"], type: "science_news", priority: 9, credibility: 9, max_items: 6, rss: "https://vnexpress.net/rss/khoa-hoc.rss", homepage: "https://vnexpress.net", enabled: true },
    { id: "vnexpress_health", name: "VnExpress Sức Khỏe", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["health", "life"], type: "newspaper", priority: 9, credibility: 9, max_items: 6, rss: "https://vnexpress.net/rss/suc-khoe.rss", homepage: "https://vnexpress.net", enabled: true },
    { id: "tuoitre_world", name: "Tuổi Trẻ Thế Giới", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["world", "politics", "military"], type: "newspaper", priority: 9, credibility: 9, max_items: 8, rss: "https://tuoitre.vn/rss/the-gioi.rss", homepage: "https://tuoitre.vn", enabled: true },
    { id: "cafef_home", name: "CafeF", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["economy", "finance", "markets"], type: "economic_news", priority: 9, credibility: 8, max_items: 8, rss: "https://cafef.vn/tin-moi-nhat.rss", homepage: "https://cafef.vn", enabled: true },
    { id: "vtv_news", name: "VTV News", country: "Vietnam", region: "Southeast Asia", language: "vi", category: ["politics", "society", "world"], type: "state_media", priority: 9, credibility: 9, max_items: 6, rss: "https://vtv.vn/rss/trong-nuoc.rss", homepage: "https://vtv.vn", enabled: true },

    // ==========================================
    // 2. KHU VỰC (ASEAN, ĐÔNG Á, ẤN ĐỘ)
    // ==========================================
    { id: "cna_asia", name: "CNA", country: "Singapore", region: "Southeast Asia", language: "en", category: ["world", "politics", "economy", "asia"], type: "news_agency", priority: 10, credibility: 9, max_items: 8, rss: "https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml&category=6511", homepage: "https://www.channelnewsasia.com", enabled: true },
    { id: "bangkokpost_th", name: "Bangkok Post", country: "Thailand", region: "Southeast Asia", language: "en", category: ["economy", "politics", "society"], type: "newspaper", priority: 8, credibility: 8, max_items: 6, rss: "https://www.bangkokpost.com/rss/data/topstories.xml", homepage: "https://www.bangkokpost.com", enabled: true },
    { id: "antara_id", name: "Antara News", country: "Indonesia", region: "Southeast Asia", language: "en", category: ["economy", "politics", "asia"], type: "news_agency", priority: 8, credibility: 9, max_items: 6, rss: "https://en.antaranews.com/rss/news.xml", homepage: "https://en.antaranews.com", enabled: true },
    { id: "nikkei_asia", name: "Nikkei Asia", country: "Japan", region: "East Asia", language: "en", category: ["economy", "finance", "business"], type: "economic_news", priority: 10, credibility: 10, max_items: 8, rss: "https://asia.nikkei.com/rss/feed/nar", homepage: "https://asia.nikkei.com", enabled: true },
    { id: "japantimes_jp", name: "The Japan Times", country: "Japan", region: "East Asia", language: "en", category: ["politics", "economy", "society"], type: "newspaper", priority: 9, credibility: 9, max_items: 6, rss: "https://www.japantimes.co.jp/feed/", homepage: "https://www.japantimes.co.jp", enabled: true },
    { id: "yonhap_kr", name: "Yonhap", country: "South Korea", region: "East Asia", language: "en", category: ["politics", "military", "economy"], type: "news_agency", priority: 9, credibility: 9, max_items: 6, rss: "https://en.yna.co.kr/RSS/news.xml", homepage: "https://en.yna.co.kr", enabled: true },
    { id: "scmp_hk", name: "South China Morning Post", country: "Hong Kong", region: "East Asia", language: "en", category: ["economy", "politics", "tech", "asia"], type: "newspaper", priority: 9, credibility: 9, max_items: 8, rss: "https://www.scmp.com/rss/91/feed", homepage: "https://www.scmp.com", enabled: true },
    { id: "economictimes_in", name: "Economic Times", country: "India", region: "South Asia", language: "en", category: ["economy", "finance", "business"], type: "economic_news", priority: 8, credibility: 9, max_items: 6, rss: "https://economictimes.indiatimes.com/rssfeedstopstories.cms", homepage: "https://economictimes.indiatimes.com", enabled: true },

    // ==========================================
    // 3. THẾ GIỚI: KINH TẾ - TÀI CHÍNH
    // ==========================================
    { id: "bloomberg_world", name: "Bloomberg", country: "USA", region: "Global", language: "en", category: ["economy", "finance", "markets"], type: "economic_news", priority: 10, credibility: 10, max_items: 8, rss: "https://feeds.bloomberg.com/markets/news.rss", homepage: "https://www.bloomberg.com", enabled: true },
    { id: "cnbc_finance", name: "CNBC", country: "USA", region: "Global", language: "en", category: ["economy", "finance", "markets"], type: "economic_news", priority: 10, credibility: 9, max_items: 8, rss: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664", homepage: "https://www.cnbc.com", enabled: true },
    { id: "marketwatch", name: "MarketWatch", country: "USA", region: "Global", language: "en", category: ["finance", "markets", "consumer"], type: "economic_news", priority: 8, credibility: 9, max_items: 6, rss: "http://feeds.marketwatch.com/marketwatch/topstories", homepage: "https://www.marketwatch.com", enabled: true },
    { id: "adb_news", name: "Asian Development Bank", country: "Global", region: "Global", language: "en", category: ["economy", "finance", "policy"], type: "international_org", priority: 9, credibility: 10, max_items: 5, rss: "https://www.adb.org/rss/news", homepage: "https://www.adb.org", enabled: true },

    // ==========================================
    // 4. THẾ GIỚI: CHÍNH TRỊ - QUÂN SỰ - AN NINH
    // ==========================================
    { id: "npr_world", name: "NPR World", country: "USA", region: "Global", language: "en", category: ["world", "politics", "society"], type: "news_agency", priority: 10, credibility: 10, max_items: 8, rss: "https://feeds.npr.org/1004/rss.xml", homepage: "https://www.npr.org", enabled: true },
    { id: "dw_germany", name: "DW", country: "Germany", region: "Europe", language: "en", category: ["world", "politics", "military"], type: "state_media", priority: 9, credibility: 9, max_items: 8, rss: "https://rss.dw.com/rdf/rss-en-world", homepage: "https://www.dw.com", enabled: true },
    { id: "france24_fr", name: "France24", country: "France", region: "Europe", language: "en", category: ["world", "politics", "military"], type: "state_media", priority: 9, credibility: 9, max_items: 6, rss: "https://www.france24.com/en/rss", homepage: "https://www.france24.com", enabled: true },
    { id: "aljazeera_me", name: "Al Jazeera", country: "Qatar", region: "Middle East", language: "en", category: ["world", "military", "conflict"], type: "state_media", priority: 9, credibility: 9, max_items: 8, rss: "https://www.aljazeera.com/xml/rss/all.xml", homepage: "https://www.aljazeera.com", enabled: true },
    { id: "kyivindependent_ua", name: "Kyiv Independent", country: "Ukraine", region: "Eastern Europe", language: "en", category: ["politics", "military", "conflict"], type: "newspaper", priority: 8, credibility: 8, max_items: 6, rss: "https://kyivindependent.com/feed/", homepage: "https://kyivindependent.com", enabled: true },

    // ==========================================
    // 5. KHOA HỌC - Y TẾ - ĐỊA LÝ - MÔI TRƯỜNG - LỊCH SỬ
    // ==========================================
    { id: "nature_journal", name: "Nature", country: "UK", region: "Global", language: "en", category: ["science", "research"], type: "science_news", priority: 10, credibility: 10, max_items: 5, rss: "https://www.nature.com/nature.rss", homepage: "https://www.nature.com", enabled: true },
    { id: "science_daily", name: "ScienceDaily", country: "USA", region: "Global", language: "en", category: ["science", "research", "health"], type: "science_news", priority: 9, credibility: 9, max_items: 8, rss: "https://www.sciencedaily.com/rss/all.xml", homepage: "https://www.sciencedaily.com", enabled: true },
    { id: "mit_science", name: "MIT News", country: "USA", region: "Global", language: "en", category: ["science", "tech"], type: "science_news", priority: 10, credibility: 10, max_items: 6, rss: "https://news.mit.edu/rss/feed", homepage: "https://news.mit.edu", enabled: true },
    { id: "who_news", name: "WHO", country: "Global", region: "Global", language: "en", category: ["health", "science", "life"], type: "international_org", priority: 9, credibility: 10, max_items: 5, rss: "https://www.who.int/rss-feeds/news-english.xml", homepage: "https://www.who.int", enabled: true },
    { id: "statnews_health", name: "STAT News", country: "USA", region: "Global", language: "en", category: ["health", "science"], type: "science_news", priority: 9, credibility: 10, max_items: 5, rss: "https://www.statnews.com/feed/", homepage: "https://www.statnews.com", enabled: true },
    { id: "mongabay_env", name: "Mongabay", country: "USA", region: "Global", language: "en", category: ["environment", "climate"], type: "science_news", priority: 9, credibility: 9, max_items: 6, rss: "https://news.mongabay.com/feed/", homepage: "https://news.mongabay.com", enabled: true },
    { id: "smithsonian", name: "Smithsonian Magazine", country: "USA", region: "Global", language: "en", category: ["culture", "history", "science"], type: "magazine", priority: 8, credibility: 10, max_items: 5, rss: "https://www.smithsonianmag.com/rss/latest_articles/", homepage: "https://www.smithsonianmag.com", enabled: true },

    // ==========================================
    // 6. CÔNG NGHỆ - AI - AN NINH MẠNG
    // ==========================================
    { id: "techcrunch", name: "TechCrunch", country: "USA", region: "Global", language: "en", category: ["tech", "startups", "ai"], type: "tech_news", priority: 10, credibility: 9, max_items: 8, rss: "https://techcrunch.com/feed/", homepage: "https://techcrunch.com", enabled: true },
    { id: "theverge", name: "The Verge", country: "USA", region: "Global", language: "en", category: ["tech", "consumer"], type: "tech_news", priority: 9, credibility: 9, max_items: 6, rss: "https://www.theverge.com/rss/index.xml", homepage: "https://www.theverge.com", enabled: true },
    { id: "arstechnica", name: "Ars Technica", country: "USA", region: "Global", language: "en", category: ["tech", "science"], type: "tech_news", priority: 9, credibility: 10, max_items: 6, rss: "http://feeds.arstechnica.com/arstechnica/index", homepage: "https://arstechnica.com", enabled: true },
    { id: "openai_blog", name: "OpenAI News", country: "USA", region: "Global", language: "en", category: ["ai", "tech"], type: "tech_news", priority: 10, credibility: 10, max_items: 5, rss: "https://openai.com/blog/rss.xml", homepage: "https://openai.com", enabled: true },
    { id: "thehackernews", name: "The Hacker News", country: "Global", region: "Global", language: "en", category: ["cybersecurity", "tech"], type: "tech_news", priority: 9, credibility: 9, max_items: 6, rss: "https://feeds.feedburner.com/TheHackersNews", homepage: "https://thehackernews.com", enabled: true }
];

module.exports = { RSS_SOURCES };
