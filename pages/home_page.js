// pages/home_page.js
class HomePage extends HTMLElement {
    connectedCallback() {
        this.render();
        this.loadLatestNews();
    }

    async loadLatestNews() {
        // ... (維持原有的新聞載入邏輯) ...
        try {
            const res = await fetch('data/news.json');
            const data = await res.json();
            const latest = data.slice(0, 3);

            const container = this.querySelector('#latest-news-container');
            if (container) {
                container.innerHTML = latest.map(item => `
                    <div class="col-md-4 mb-3">
                        <div class="card h-100 shadow-sm border-0">
                            <div class="card-body">
                                <span class="badge bg-danger mb-2">${item.category}</span>
                                <h5 class="card-title text-dark">${item.title}</h5>
                                <p class="card-text text-muted small">${item.date}</p>
                                <p class="card-text">${item.summary}</p>
                            </div>
                            <div class="card-footer bg-white border-0">
                                 <a href="#news" class="btn btn-sm btn-outline-secondary">閱讀更多</a>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        } catch (e) {
            console.error('News loading error:', e);
        }
    }

    render() {
        this.innerHTML = `
            <style>
                /* [關鍵修改] 強制覆蓋 Body 設定，讓圖片可以頂到最上面 */
                body {
                    padding-top: 0 !important;
                }

                /* Hero 區塊：增加高度，確保視覺效果 */
                .hero-section {
                    background: url('images/index.jpg') center/cover no-repeat;
                    height: 700px; /* 加高一點，因為現在含 Header 區域 */
                    position: relative;
                    /* 加上一點上方內距，讓中間的文字框不要被 Header 遮住 */
                    padding-top: 100px; 
                }
                
                /* 半透明白框樣式 */
                .glass-box {
                    background: rgba(255, 255, 255, 0.75);
                    padding: 30px 60px;
                    border: 1px solid rgba(255, 255, 255, 0.9);
                    border-radius: 8px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(4px);
                    max-width: 90%;
                }

                .hero-title {
                    color: #000;
                    font-weight: bold;
                    letter-spacing: 5px;
                    margin: 0;
                    font-size: 3.5rem;
                }

                @media (max-width: 768px) {
                    .hero-section { height: 500px; }
                    .hero-title { font-size: 2rem; letter-spacing: 2px; }
                    .glass-box { padding: 20px 30px; }
                }
            </style>

            <section class="hero-section d-flex align-items-center justify-content-center">
                <div class="glass-box text-center">
                    <h1 class="hero-title">英國皇家幼兒園</h1>
                </div>
            </section>

            <section class="py-5">
                <div class="container">
                    <div class="row align-items-center">
                        <div class="col-md-6 mb-4 mb-md-0">
                            <img src="images/2.jpg" class="img-fluid rounded shadow" alt="About Us">
                        </div>
                        <div class="col-md-6">
                            <h2 class="mb-3 fw-bold" style="color: var(--royal-blue);">關於我們</h2>
                            <h4 class="text-muted mb-3">給孩子最好的起跑點</h4>
                            <p class="lead" style="font-size: 1.1rem; line-height: 1.8;">
                                我們致力於為每個孩子創造一個快樂、安全、充滿學習機會的環境。
                            </p>
                            <a href="#about" class="btn btn-outline-primary mt-3">查看完整介紹</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="py-5 bg-light">
                <div class="container">
                    <div class="d-flex justify-content-between align-items-end mb-4">
                        <h2 class="mb-0 fw-bold" style="color: var(--royal-blue);">最新消息</h2>
                        <a href="#news" class="text-decoration-none">查看更多 <i class="bi bi-arrow-right"></i></a>
                    </div>
                    <div class="row" id="latest-news-container">
                        <div class="col-12 text-center py-5">
                            <div class="spinner-border text-primary" role="status"></div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}
customElements.define('home-page', HomePage);