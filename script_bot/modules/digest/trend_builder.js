// FILE: script_bot/modules/digest/trend_builder.js
const gateway = require('../ai/gateway');
const logger = require('../utils/logger');

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function mapDomain(categories = []) {
    const str = categories.join(' ').toLowerCase();
    if (str.includes('military') || str.includes('conflict') || str.includes('security')) return 'security';
    if (str.includes('politics') || str.includes('diplomacy') || str.includes('policy') || str.includes('law')) return 'politics';
    if (str.includes('economy') || str.includes('finance') || str.includes('trade') || str.includes('money') || str.includes('business') || str.includes('markets')) return 'economy';
    if (str.includes('science') || str.includes('health') || str.includes('research')) return 'science';
    if (str.includes('tech') || str.includes('ai') || str.includes('cybersecurity') || str.includes('startups')) return 'tech';
    if (str.includes('environment') || str.includes('climate') || str.includes('history') || str.includes('culture')) return 'geography';
    return 'general';
}

async function buildTrendsAndVideoIdeas(allTopics = []) {
    const now = Date.now();
    const recentTopics = allTopics.filter(t => (now - (t.last_updated || t.timestamp || 0)) <= SEVEN_DAYS_MS);

    // 1. Xếp hạng các chủ đề hot nhất thời gian qua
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

    // 2. Gọi AI 1 lần duy nhất để sinh gợi ý chủ đề Video từ Top 10 Trend nóng nhất
    const top10Context = rankedHotTopics.slice(0, 10).map((t, i) =>
        `${i + 1}. [${t.domain.toUpperCase()}] ${t.title} (Độ nóng: ${t.heat_score}/100, ${t.sources_count} nguồn): ${t.short_summary}`
    ).join('\n');

    const prompt = `Dưới đây là danh sách các sự kiện nóng nhất thời gian qua thuộc các mảng Kinh tế, Chính trị, An ninh, Khoa học, Công nghệ, Địa lý:
${top10Context}

Nhiệm vụ: Dựa trên các sự kiện nóng trên, hãy gợi ý 8 CHỦ ĐỀ LÀM VIDEO YOUTUBE / TIKTOK hấp dẫn, an toàn chính sách (tập trung giải thích kiến thức, cơ chế khoa học, bối cảnh địa lý, lịch sử hoặc tác động kinh tế đời sống; KHÔNG kích động hay bình luận chính trị cực đoan).

LỆNH TUYỆT ĐỐI: CHỈ trả về JSON hợp lệ theo đúng mẫu sau, không thêm chữ bên ngoài:
{
  "video_suggestions": [
    {
      "based_on_trend": "Tên sự kiện gốc đang hot",
      "domain": "economy | politics | security | science | tech | geography",
      "video_title": "Tiêu đề video gợi ý thu hút, gây tò mò (Tiếng Việt)",
      "hook_3s": "Câu mở đầu 3 giây đầu tiên giữ chân người xem",
      "key_points": ["Ý chính 1 cần giải thích", "Ý chính 2", "Ý chính 3"],
      "visual_cues": "Gợi ý hình ảnh minh họa (VD: sơ đồ tuyến đường biển, biểu đồ so sánh, mô phỏng 3D...)",
      "format": "TikTok/Shorts (60s) hoặc YouTube (8-12 phút)"
    }
  ]
}`;

    let videoSuggestions = [];
    try {
        logger.info('[Trend Engine] Đang tổng hợp gợi ý chủ đề video từ các trend nóng nhất...');
        const aiRes = await gateway.executeTask('WEEKLY_REPORT', prompt);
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
