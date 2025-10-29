// AI助手应用
class AIAssistantApp {
    constructor() {
        this.searchInput = null;
        this.recentSearches = [
            '哪些保单要到期了',
            '高血压能理赔吗',
            '理赔问题',
            'xx保单保障范围'
        ];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        console.log('AI助手初始化完成');
    }
    
    // 绑定事件
    bindEvents() {
        // 搜索输入框
        this.searchInput = document.querySelector('.search-bar input');
        if (this.searchInput) {
            this.searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch(e.target.value);
                }
            });
        }
        
        // 清空按钮
        const clearBtn = document.querySelector('.clear-btn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.clearRecentSearches();
            });
        }
        
        // 搜索标签
        const searchTags = document.querySelectorAll('.search-tag');
        searchTags.forEach(tag => {
            tag.addEventListener('click', () => {
                const query = tag.textContent;
                this.handleSearch(query);
            });
        });
        
        // 智能分析卡片
        const analysisCards = document.querySelectorAll('.analysis-card');
        analysisCards.forEach(card => {
            card.addEventListener('click', () => {
                const text = card.querySelector('span').textContent;
                this.handleAnalysis(text);
            });
        });
        
        // DeepSeek按钮
        const deepseekBtn = document.querySelector('.deepseek-btn');
        if (deepseekBtn) {
            deepseekBtn.addEventListener('click', () => {
                this.showDeepSeekInfo();
            });
        }
    }
    
    // 处理搜索
    handleSearch(query) {
        if (!query || !query.trim()) {
            return;
        }
        
        console.log('搜索:', query);
        
        // 显示搜索结果提示
        this.showSearchResult(query);
        
        // 清空输入框
        if (this.searchInput) {
            this.searchInput.value = '';
        }
    }
    
    // 显示搜索结果
    showSearchResult(query) {
        const messages = [
            `正在为您查询"${query}"...`,
            `已找到相关保险信息`,
            `为您推荐以下保单`,
            `分析结果即将呈现`
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        // 创建临时提示
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(139, 92, 246, 0.95);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            font-size: 16px;
            font-weight: 600;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            animation: fadeInScale 0.3s ease;
        `;
        toast.textContent = randomMessage;
        document.body.appendChild(toast);
        
        // 2秒后移除
        setTimeout(() => {
            toast.style.animation = 'fadeOutScale 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 2000);
    }
    
    // 清空最近搜索
    clearRecentSearches() {
        console.log('清空最近搜索');
        
        const searchTags = document.querySelector('.search-tags');
        if (searchTags) {
            searchTags.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            searchTags.style.opacity = '0';
            searchTags.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                searchTags.innerHTML = '<div style="color: rgba(255,255,255,0.6); text-align: center; padding: 20px;">暂无搜索记录</div>';
                searchTags.style.opacity = '1';
                searchTags.style.transform = 'scale(1)';
            }, 300);
        }
    }
    
    // 处理智能分析
    handleAnalysis(type) {
        console.log('智能分析:', type);
        
        const analysisMessages = {
            '保险购买建议': '正在根据您的情况分析最适合的保险产品...',
            '理赔流程预演练': '正在为您模拟理赔流程，请稍候...'
        };
        
        const message = analysisMessages[type] || '正在处理您的请求...';
        
        // 创建加载提示
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, rgba(139, 92, 246, 0.95), rgba(99, 102, 241, 0.95));
            color: white;
            padding: 25px 35px;
            border-radius: 18px;
            font-size: 16px;
            font-weight: 600;
            box-shadow: 0 15px 40px rgba(139, 92, 246, 0.4);
            z-index: 1000;
            animation: fadeInScale 0.3s ease;
            text-align: center;
        `;
        toast.innerHTML = `
            <div style="margin-bottom: 10px;">
                <svg width="40" height="40" viewBox="0 0 24 24" style="animation: spin 1s linear infinite;">
                    <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" fill="none" opacity="0.3"/>
                    <path d="M12 2 A10 10 0 0 1 22 12" stroke="white" stroke-width="2" fill="none"/>
                </svg>
            </div>
            <div>${message}</div>
        `;
        document.body.appendChild(toast);
        
        // 添加旋转动画
        const style = document.createElement('style');
        style.textContent = `
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        // 2.5秒后移除
        setTimeout(() => {
            toast.style.animation = 'fadeOutScale 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(toast);
                document.head.removeChild(style);
            }, 300);
        }, 2500);
    }
    
    // 显示DeepSeek信息
    showDeepSeekInfo() {
        console.log('查看DeepSeek详情');
        
        const info = document.createElement('div');
        info.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
            padding: 20px;
        `;
        
        info.innerHTML = `
            <div style="
                background: linear-gradient(135deg, rgba(139, 92, 246, 0.95), rgba(99, 102, 241, 0.95));
                border-radius: 25px;
                padding: 30px;
                max-width: 400px;
                color: white;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                animation: scaleIn 0.3s ease;
            ">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px;">
                    <svg width="32" height="32" viewBox="0 0 24 24">
                        <path d="M13 2 L3 14 L12 14 L11 22 L21 10 L12 10 L13 2 Z" fill="white"/>
                    </svg>
                    <h2 style="font-size: 22px; font-weight: 700; margin: 0;">DeepSeek AI</h2>
                </div>
                <p style="font-size: 15px; line-height: 1.8; margin-bottom: 20px; opacity: 0.95;">
                    DeepSeek是专为保险行业打造的AI助手，具备以下优势：
                </p>
                <ul style="font-size: 14px; line-height: 2; margin-bottom: 25px; padding-left: 20px;">
                    <li>深度学习保险知识库</li>
                    <li>精准的理赔预测分析</li>
                    <li>个性化保险规划建议</li>
                    <li>7x24小时智能客服</li>
                    <li>实时政策解读更新</li>
                </ul>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    width: 100%;
                    padding: 14px;
                    background: white;
                    color: #8B5CF6;
                    border: none;
                    border-radius: 12px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                " onmouseover="this.style.background='#F3F4F6'" onmouseout="this.style.background='white'">
                    我知道了
                </button>
            </div>
        `;
        
        // 点击背景关闭
        info.addEventListener('click', (e) => {
            if (e.target === info) {
                info.remove();
            }
        });
        
        document.body.appendChild(info);
        
        // 添加动画
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes scaleIn {
                from { transform: scale(0.9); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
            @keyframes fadeInScale {
                from { transform: translate(-50%, -50%) scale(0.9); opacity: 0; }
                to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            }
            @keyframes fadeOutScale {
                from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                to { transform: translate(-50%, -50%) scale(0.9); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new AIAssistantApp();
});

