// FILE: assets/js/ui-trends.js
import { escapeHtml } from './utils.js';
import { getGlobalNewsData } from './api.js';
import { openModal } from './modal.js';

const DOMAIN_META = {
    economy: { label: '💰 Kinh tế & Tài chính', color: '#f59e0b' },
    politics: { label: '🏛️ Chính trị', color: '#6366f1' },
    security: { label: '🛡️ An ninh & Quân sự', color: '#ef4444' },
    science: { label: '🔬 Khoa học', color: '#10b981' },
    tech: { label: '🤖 Công nghệ & AI', color: '#8b5cf6' },
    life: { label: '🏠 Sinh hoạt & Đời sống', color: '#ec4899' },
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

    // 1. TOP CHỦ ĐỀ HOT NHẤT THỜI GIAN QUA
    if (hotTopics.length === 0) {
        hotContainer.innerHTML = '<p style="opacity:0.7;">Chưa có dữ liệu chủ đề nóng.</p>';
    } else {
        hotContainer.innerHTML = hotTopics.map((item, idx) => {
            const meta = DOMAIN_META[item.domain] || DOMAIN_META.general;
            return `
            <div class="news-card hot-topic-card" data-key="${escapeHtml(item.event_key)}" style="margin-bottom: 12px; border-left: 4px solid ${meta.color};">
                <div class="news-meta">
                    <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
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

    // 2. GỢI Ý CHỦ ĐỀ & NỘI DUNG CHUYÊN SÂU CHO ĐẠI CHÚNG
    if (suggestions.length === 0) {
        ideaContainer.innerHTML = '<p style="opacity:0.7;">Đang chờ AI tạo gợi ý chủ đề video chuyên sâu...</p>';
    } else {
        ideaContainer.innerHTML = suggestions.map((idea, idx) => {
            const meta = DOMAIN_META[idea.domain] || DOMAIN_META.general;
            const consequencesHtml = (idea.consequences || [])
                .map(c => `<li style="margin-bottom:4px;">${escapeHtml(c)}</li>`).join('');

            return `
            <div class="news-card" style="margin-bottom: 0; border-top: 4px solid ${meta.color}; cursor: default;">
                <div class="news-meta">
                    <span class="news-tag" style="background:${meta.color}20; color:${meta.color};">${meta.label}</span>
                    <span style="font-size:12px; opacity:0.8;">${escapeHtml(idea.format || 'YouTube / TikTok')}</span>
                </div>
                <div style="font-size:12px; opacity:0.7; margin-bottom:6px;">
                    ↳ Từ sự kiện hot: <strong>${escapeHtml(idea.based_on_trend || '')}</strong>
                </div>
                <h3 style="font-size:17px; color:var(--md-sys-color-primary); margin-bottom:10px;">${escapeHtml(idea.video_title)}</h3>

                <div style="background:rgba(249,115,22,0.08); border-left:3px solid #f97316; padding:10px; border-radius:6px; margin-bottom:12px; font-size:13px; line-height:1.5;">
                    <strong style="color:#f97316;">🎬 Hook 3 giây:</strong> "${escapeHtml(idea.hook_3s || '')}"
                </div>

                <div style="font-size:13px; line-height:1.55; display:flex; flex-direction:column; gap:10px; margin-bottom:14px;">
                    <div>
                        <strong style="color:#3b82f6;">📘 Khái niệm & Bản chất:</strong><br>
                        <span style="opacity:0.9;">${escapeHtml(idea.concept_simple || '')}</span>
                    </div>
                    <div>
                        <strong style="color:#10b981;">⚙️ Ứng dụng / Bối cảnh:</strong><br>
                        <span style="opacity:0.9;">${escapeHtml(idea.application_or_context || '')}</span>
                    </div>
                    <div>
                        <strong style="color:#f59e0b;">🎯 Tác động đến đại đa số:</strong><br>
                        <span style="opacity:0.9;">${escapeHtml(idea.direct_impact || '')}</span>
                    </div>
                    ${consequencesHtml ? `
                    <div>
                        <strong style="color:#ef4444;">⏩ Hệ quả ngắn & dài hạn:</strong>
                        <ul style="padding-left:18px; margin-top:4px; opacity:0.9;">${consequencesHtml}</ul>
                    </div>` : ''}
                    <div style="font-size:12px; opacity:0.75;">
                        <strong>🖼️ Hình ảnh minh họa:</strong> ${escapeHtml(idea.visual_cues || '')}
                    </div>
                </div>

                <button class="copy-script-prompt-btn" data-idx="${idx}" style="margin-top:auto; width:100%; justify-content:center; background:var(--md-sys-color-primary); color:#fff; border:none; padding:10px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer; display:flex; align-items:center; gap:6px;">
                    <span class="material-icons-round" style="font-size:16px;">content_copy</span> Copy Prompt viết kịch bản chuyên sâu
                </button>
            </div>`;
        }).join('');

        ideaContainer.querySelectorAll('.copy-script-prompt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idea = suggestions[Number(btn.getAttribute('data-idx'))];
                const scriptPrompt = `Hãy viết kịch bản video ${idea.format} dễ hiểu cho ĐẠI ĐA SỐ NGƯỜI XEM (giọng kể tự nhiên, ví dụ gần gũi, không dùng thuật ngữ khó hiểu) dựa trên dàn ý chuyên sâu sau:
- Tiêu đề: ${idea.video_title}
- Sự kiện thời sự gốc: ${idea.based_on_trend}
- Hook 3 giây đầu: ${idea.hook_3s}
- 1. Khái niệm & Bản chất: ${idea.concept_simple}
- 2. Ứng dụng / Bối cảnh: ${idea.application_or_context}
- 3. Tác động trực tiếp đến đời sống: ${idea.direct_impact}
- 4. Hệ quả ngắn & dài hạn: ${(idea.consequences || []).join(' | ')}
- Gợi ý hình ảnh/đồ họa: ${idea.visual_cues}

Yêu cầu trình bày: Chia thành bảng 2 cột [Thời lượng & Cảnh quay/Đồ họa] và [Lời thoại Voice-over]. Cuối video có 1 câu hỏi mở để kích thích bình luận. Khách quan, không kích động.`;

                copyTextFallback(scriptPrompt).then(() => {
                    btn.innerHTML = `<span class="material-icons-round" style="font-size:16px;">check</span> Đã copy Prompt kịch bản!`;
                    setTimeout(() => {
                        btn.innerHTML = `<span class="material-icons-round" style="font-size:16px;">content_copy</span> Copy Prompt viết kịch bản chuyên sâu`;
                    }, 1800);
                });
            });
        });
    }
}
