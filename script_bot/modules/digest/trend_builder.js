// FILE: script_bot/modules/digest/trend_builder.js
const gateway = require('../ai/gateway');
const logger = require('../utils/logger');

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function mapDomain(categories = []) {
    const str = categories.join(' ').toLowerCase();
    if (str.includes('military') || str.includes('conflict') || str.includes('security')) return 'security';
    if (str.includes('politics') || str.includes('diplomacy') || str.includes('policy') || str.includes('law')) return 'politics';
    if (str.includes('economy') || str.includes('finance') || str.includes('trade') || str.includes('money') || str.includes('business') || str.includes('markets')) return 'economy';
    if (str.includes('science') || str.includes('research')) return 'science';
    if (str.includes('tech') || str.includes('ai') || str.includes('cybersecurity') || str.includes('startups')) return 'tech';
    if (str.includes('society') || str.includes('life') || str.includes('consumer') || str.includes('health') || str.includes('education')) return 'life';
    if (str.includes('environment') || str.includes('climate') || str.includes('history') || str.includes('culture')) return 'geography';
    return 'general';
}

async function buildTrendsAndVideoIdeas(allTopics = []) {
    const now = Date.now();
    const recentTopics = allTopics.filter(t => (now - (t.last_updated || t.timestamp || 0)) <= SEVEN_DAYS_MS);

    // 1. Xếp hạng Top 15 chủ đề nóng nhất 7 ngày qua (Cân bằng cả VN, Khu vực & Thế giới)
    const rankedHotTopics = recentTopics.map(t => {
        const sourceCount = (t.sources || []).length;
        const updates = t.update_count || 1;
        const ageHours = Math.max(1, (now - (t.last_updated || t.timestamp || now)) / 3600000);
        const recencyBonus = Math.max(0, 30 - ageHours * 0.25);

        const heatScore = Math.min(100, Math.round(
            (sourceCount * 15) + (updates * 10) + ((t.importance || 50) * 0.3) + recencyBonus
        ));

        return {
            event_key: t.event_key,
            title: t.title || t.cluster_title,
            short_summary: t.short_summary,
            domain: mapDomain(t.categories),
            regions: t.regions || [],
            heat_score: heatScore,
            sources_count: sourceCount,
            update_count: updates,
            last_updated: t.last_updated || t.timestamp,
            sources: (t.sources || []).slice(0, 4).map(s => ({
                source_name: s.source_name,
                url: s.url
            }))
        };
    })
    .sort((a, b) => b.heat_score - a.heat_score)
    .slice(0, 15);

    if (rankedHotTopics.length === 0) {
        return { updated_at: now, hot_topics: [], video_suggestions: [] };
    }

    // 2. Gọi AI Tầng 3 (gemini-3.8-flash) 1 lần duy nhất để tạo Dàn ý chuyên sâu cho đại chúng
    const top12Context = rankedHotTopics.slice(0, 12).map((t, i) =>
        `${i + 1}. [${t.domain.toUpperCase()} | Vùng: ${(t.regions || []).join(',') || 'GLOBAL'}] ${t.title} (Độ nóng: ${t.heat_score}/100): ${t.short_summary}`
    ).join('\n');

    const prompt = `Dưới đây là 12 sự kiện/vấn đề nóng nhất tại Việt Nam, Khu vực và Thế giới trong tuần qua:
${top12Context}

NHIỆM VỤ:
Từ các sự kiện trên, hãy đề xuất 8 CHỦ ĐỀ LÀM VIDEO CHUYÊN SÂU dành cho ĐẠI ĐA SỐ NGƯỜI XEM (người bình thường không có nền tảng chuyên môn sâu vẫn hiểu ngay và thấy liên quan đến cuộc sống của mình).
- Ưu tiên phân bổ đều các mảng: Kinh tế/Tài chính/Sinh hoạt, Khoa học/Công nghệ, Địa lý/Chính trị/An ninh.
- Biến tin thời sự thành kiến thức giải thích (Explainer) an toàn chính sách, khách quan, không kích động.

LỆNH TUYỆT ĐỐI: CHỈ trả về JSON hợp lệ theo đúng cấu trúc sau:
{
  "video_suggestions": [
    {
      "based_on_trend": "Tên sự kiện gốc đang hot",
      "domain": "economy | politics | security | science | tech | life | geography",
      "video_title": "Tiêu đề video dễ hiểu, đánh trúng sự tò mò của số đông",
      "hook_3s": "Câu mở đầu 3 giây đầu tiên kéo người xem ở lại",
      "concept_simple": "KHÁI NIỆM & BẢN CHẤT: Giải thích vấn đề/công nghệ/chính sách này là gì bằng ngôn ngữ đời thường, dùng ví dụ so sánh quen thuộc (2-3 câu).",
      "application_or_context": "ỨNG DỤNG / BỐI CẢNH: Nó đang được ứng dụng vào đâu trong thực tế hoặc nguyên nhân sâu xa nào khiến vấn đề này bùng nổ lúc này? (2-3 câu).",
      "direct_impact": "TÁC ĐỘNG TRỰC TIẾP: Người dân bình thường bị ảnh hưởng gì đến túi tiền, công việc, sức khỏe hoặc sinh hoạt hằng ngày? (2-3 câu).",
      "consequences": [
        "Hệ quả ngắn hạn (3-6 tháng tới)",
        "Hệ quả dài hạn (xu hướng 1-3 năm tới)"
      ],
      "visual_cues": "Gợi ý hình ảnh/đồ họa minh họa dễ hình dung cho người xem",
      "format": "TikTok/Shorts (60-90s) hoặc YouTube Giải thích (8-12 phút)"
    }
  ]
}`;

    let videoSuggestions = [];
    try {
        logger.info('[Trend Engine] Đang tổng hợp chủ đề video chuyên sâu từ Top Trend...');
        const aiRes = await gateway.executeTask('TRENDS_IDEAS', prompt);
        if (aiRes && Array.isArray(aiRes.video_suggestions)) {
            videoSuggestions = aiRes.video_suggestions;
        }
    } catch (err) {
        logger.warn(`[Trend Engine] Lỗi sinh gợi ý video từ AI: ${err.message}`);
    }

    return {
        updated_at: now,
        hot_topics: rankedHotTopics,
        video_suggestions: videoSuggestions
    };
}

module.exports = { buildTrendsAndVideoIdeas };
