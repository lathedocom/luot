// FILE: assets/js/ui-trends.js
import { escapeHtml } from './utils.js';
import { getGlobalNewsData } from './api.js';
import { openModal } from './modal.js';

const DOMAIN_META = {
    economy: { label: '💰 Kinh tế', color: '#f59e0b' },
    politics: { label: '🏛️ Chính trị', color: '#6366f1' },
    security: { label: '🛡️ An ninh', color: '#ef4444' },
    science: { label: '🔬 Khoa học', color: '#10b981' },
    tech: { label: '🤖 Công nghệ', color: '#8b5cf6' },
    geography: { label: '🌍 Địa lý & Môi trường', color: '#06b6d4' },
    general: { label: '📌 Tổng hợp', color: '#64748b' }
};

function copyTextFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve) => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
    });
}

export function renderTrendsHub(trendsHub = {}) {
    const hotContainer = document.getElementById('hot-topics-list');
    const ideaContainer = document.getElementById('video-ideas-list');
    if (!hotContainer || !ideaContainer) return;

    const hotTopics = trendsHub.hot_topics || [];
    const suggestions = trendsHub.video_suggestions || [];

    // 1. RENDER TOP CHỦ ĐỀ HOT NHẤT THỜI GIAN QUA
    if (hotTopics.length === 0) {
        hotContainer.innerHTML = '<p style="opacity:0.7;">Chưa có dữ liệu chủ đề nóng.</p>';
    } else {
        hotContainer.innerHTML = hotTopics.map((item, idx) => {
            const meta = DOMAIN_META[item.domain] || DOMAIN_META.general;
            return `
            <div class="news-card hot-topic-card" data-key="${escapeHtml(item.event_key)}" style="margin-bottom: 12px; border-left: 4px solid ${meta.color};">
                <div class="news-meta">
                    <div style="display:flex; gap:8px; align-items:center;">
                        <span style="font-weight:800; color:#f97316;">#${idx + 1}</span>
                        <span class="news-tag" style="background:${meta.color}20; color:${meta.color};">${meta.label}</span>
                    </div>
                    <span style="font-size:12px; font-weight:600; color:#f97316;">🔥 ${item.heat_score} điểm • ${item.sources_count} nguồn</span>
                </div>
                <h3 style="font-size:16px;">${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.short_summary)}</p>
            </div>`;
        }).join('');

        hotContainer.querySelectorAll('.hot-topic-card').forEach(card => {
            card.addEventListener('click', () => {
                const key = card.getAttribute('data-key');
                const fullTopic = getGlobalNewsData().find(t => t.event_key === key);
                if (fullTopic) openModal(fullTopic);
            });
        });
    }

    // 2. RENDER GỢI Ý CHỦ ĐỀ VIDEO TỪ CÁC TREND TRÊN
    if (suggestions.length === 0) {
        ideaContainer.innerHTML = '<p style="opacity:0.7;">Đang chờ AI tạo gợi ý chủ đề video...</p>';
    } else {
        ideaContainer.innerHTML = suggestions.map((idea, idx) => {
            const meta = DOMAIN_META[idea.domain] || DOMAIN_META.general;
            const pointsHtml = (idea.key_points || []).map(p => `<li style="margin-bottom:4px;">${escapeHtml(p)}</li>`).join('');

            return `
            <div class="news-card" style="margin-bottom: 0; border-top: 4px solid ${meta.color}; cursor: default;">
                <div class="news-meta">
                    <span class="news-tag" style="background:${meta.color}20; color:${meta.color};">${meta.label}</span>
                    <span style="font-size:12px; opacity:0.8;">${escapeHtml(idea.format || 'YouTube / TikTok')}</span>
                </div>
                <div style="font-size:12px; opacity:0.7; margin-bottom:6px;">
                    ↳ Ăn theo trend: <strong>${escapeHtml(idea.based_on_trend || '')}</strong>
                </div>
                <h3 style="font-size:17px; color:var(--md-sys-color-primary);">${escapeHtml(idea.video_title)}</h3>

                <div style="background:rgba(249,115,22,0.08); border-left:3px solid #f97316; padding:10px; border-radius:6px; margin:10px 0; font-size:13px;">
                    <strong style="color:#f97316;">🎬 Hook 3 giây đầu:</strong> "${escapeHtml(idea.hook_3s || '')}"
                </div>

                <div style="font-size:13px; margin-bottom:10px;">
                    <strong>Dàn ý kiến thức cần giải thích:</strong>
                    <ul style="padding-left:18px; margin-top:6px; opacity:0.9; line-height:1.5;">${pointsHtml}</ul>
                </div>

                <div style="font-size:12px; opacity:0.8; margin-bottom:12px;">
                    <strong>🖼️ Gợi ý hình ảnh/đồ họa:</strong> ${escapeHtml(idea.visual_cues || '')}
                </div>

                <button class="copy-script-prompt-btn" data-idx="${idx}" style="margin-top:auto; width:100%; justify-content:center; background:var(--md-sys-color-primary); color:#fff; border:none; padding:10px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer; display:flex; align-items:center; gap:6px;">
                    <span class="material-icons-round" style="font-size:16px;">content_copy</span> Copy Prompt viết kịch bản chi tiết
                </button>
            </div>`;
        }).join('');

        ideaContainer.querySelectorAll('.copy-script-prompt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idea = suggestions[Number(btn.getAttribute('data-idx'))];
                const scriptPrompt = `Hãy viết kịch bản video ${idea.format} lôi cuốn, dễ hiểu, khách quan và giàu kiến thức cho chủ đề sau:
- Tiêu đề video: ${idea.video_title}
- Bối cảnh thời sự liên quan: ${idea.based_on_trend}
- Câu mở đầu (Hook 3s): ${idea.hook_3s}
- Các luận điểm chính cần giải thích: ${(idea.key_points || []).join('; ')}
- Gợi ý hình ảnh minh họa: ${idea.visual_cues}

Yêu cầu: Chia kịch bản thành 2 cột [Thời lượng & Hình ảnh minh họa] và [Lời thoại Voice-over tự nhiên]. Tuyệt đối không dùng từ ngữ kích động hay khẳng định cảm tính.`;

                copyTextFallback(scriptPrompt).then(() => {
                    btn.innerHTML = `<span class="material-icons-round" style="font-size:16px;">check</span> Đã copy Prompt kịch bản!`;
                    setTimeout(() => {
                        btn.innerHTML = `<span class="material-icons-round" style="font-size:16px;">content_copy</span> Copy Prompt viết kịch bản chi tiết`;
                    }, 1800);
                });
            });
        });
    }
}
