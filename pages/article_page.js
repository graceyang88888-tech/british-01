// pages/article_page.js
class ArticlePage extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initAiFeatures();
    }

    render() {
        this.innerHTML = `
            <div class="container py-5">
                <h2 class="text-center mb-5" style="color: var(--royal-blue);">學生作品賞析</h2>
                
                <div class="row g-4">
                    <div class="col-lg-6">
                        <div class="card shadow-sm h-100">
                            <div class="card-body">
                                <h4 class="card-title">大班集體創作：未來的城市</h4>
                                <p class="text-muted mb-3">2024-05-20 | 指導老師：陳雅婷</p>
                                <div class="bg-light p-3 mb-3 rounded">
                                    <p class="card-text mb-0">
                                        這幅作品由大班 15 位小朋友共同完成，他們使用了水彩、蠟筆以及回收的牛奶盒作為媒材。
                                        畫作中可以看到飛行的汽車、高聳入雲的綠色建築，還有專門給恐龍居住的公園。
                                        孩子們希望能創造一個人類與動物和平共處，且充滿科技便利的未來世界。
                                        這過程中，孩子們學習了分工合作，有人負責塗底色，有人負責剪貼，展現了極佳的團隊默契。
                                    </p>
                                </div>
                                
                                <div class="ai-summary-section mt-3">
                                    <button class="btn btn-outline-primary btn-sm ai-btn" data-target="summary-1">
                                        ? Gemini AI 重點摘要
                                    </button>
                                    <div id="summary-1" class="mt-3 p-3 bg-primary bg-opacity-10 rounded d-none">
                                        </div>
                                </div>
                            </div>
                        </div>
                    </div>

                     <div class="col-lg-6">
                        <div class="card shadow-sm h-100">
                            <div class="card-body">
                                <h4 class="card-title">中班黏土展：我的美味午餐</h4>
                                <p class="text-muted mb-3">2024-05-15 | 指導老師：Linda</p>
                                <div class="bg-light p-3 mb-3 rounded">
                                    <p class="card-text mb-0">
                                        本次黏土課程的主題是「食物」。孩子們觀察了午餐的菜色，並嘗試用輕黏土捏塑出來。
                                        小明做了一個超大的漢堡，小華則做了她最愛的草莓蛋糕。
                                        透過搓、揉、捏、壓等動作，訓練孩子的手部小肌肉發展。
                                        完成後，大家還舉辦了一場假裝的「試吃大會」，互相介紹自己的作品，場面非常溫馨有趣。
                                    </p>
                                </div>
                                
                                <div class="ai-summary-section mt-3">
                                    <button class="btn btn-outline-primary btn-sm ai-btn" data-target="summary-2">
                                        ? Gemini AI 重點摘要
                                    </button>
                                    <div id="summary-2" class="mt-3 p-3 bg-primary bg-opacity-10 rounded d-none"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    initAiFeatures() {
        const buttons = this.querySelectorAll('.ai-btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', async () => {
                const targetId = btn.getAttribute('data-target');
                const outputDiv = this.querySelector(`#${targetId}`);

                // UI 互動狀態
                btn.disabled = true;
                btn.innerHTML = `<span class="spinner-border spinner-border-sm"></span>生成中...`;
                outputDiv.classList.remove('d-none');
                outputDiv.innerHTML = '正在連線 Gemini API 分析文章...';

                // 模擬 API 延遲 (setTimeout)
                await new Promise(r => setTimeout(r, 1500));

                // 模擬 AI 回傳結果 (3點精簡摘要) 
                const mockSummaries = {
                    'summary-1': `
                        <strong>Gemini 摘要結果：</strong>
                        <ul class="mb-0 mt-2 small">
                            <li>媒材多元：結合水彩、蠟筆與回收材料。</li>
                            <li>創意主題：展現人類、動物與科技共存的未來觀。</li>
                            <li>教育意義：培養學童分工合作與團隊默契。</li>
                        </ul>
                    `,
                    'summary-2': `
                        <strong>Gemini 摘要結果：</strong>
                        <ul class="mb-0 mt-2 small">
                            <li>課程目標：透過捏塑食物訓練手部小肌肉發展。</li>
                            <li>創作內容：包含漢堡、草莓蛋糕等豐富主題。</li>
                            <li>互動教學：舉辦「試吃大會」增進表達與社交能力。</li>
                        </ul>
                    `
                };

                outputDiv.innerHTML = mockSummaries[targetId];
                btn.innerHTML = '? Gemini AI 重點摘要 (已完成)';
                // btn.disabled = false; // 可選擇是否允許再次生成
            });
        });
    }
}
customElements.define('article-page', ArticlePage);
