// pages/news_page.js
class NewsPage extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initSidebarInteraction();
    }

    // 初始化：監聽 Sidebar 的篩選事件
    initSidebarInteraction() {
        const sidebar = this.querySelector('app-sidebar');

        // [cite: 63] 監聽 filter-select 事件
        sidebar.addEventListener('filter-select', (e) => {
            const category = e.detail.category;
            this.filterNews(category);
        });

        // 初始載入全部
        this.filterNews('全部');
    }

    async filterNews(category) {
        const container = this.querySelector('#news-list');
        container.innerHTML = '<div class="spinner-border text-primary" role="status"></div>';

        try {
            const res = await fetch('data/news.json');
            let data = await res.json();

            // 前端篩選
            if (category !== '全部') {
                data = data.filter(item => item.category === category);
            }

            container.innerHTML = data.map(item => `
                <div class="card mb-3 shadow-sm border-0">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="badge bg-primary">${item.category}</span>
                            <small class="text-muted">${item.date}</small>
                        </div>
                        <h4 class="card-title text-dark">${item.title}</h4>
                        <p class="card-text">${item.summary}</p>
                        <a href="#" class="btn btn-sm btn-outline-secondary">閱讀更多</a>
                    </div>
                </div>
            `).join('');

        } catch (e) {
            container.innerHTML = '<p class="text-danger">資料載入失敗</p>';
        }
    }

    render() {
        // [cite: 65, 66] RWD 格線系統 CSS
        // Desktop: 280px 1fr
        // Mobile: 1fr (上下排列)
        const style = `
            <style>
                .page-layout {
                    display: grid;
                    grid-template-columns: 280px minmax(0, 1fr);
                    gap: 30px;
                    padding: 40px 0;
                }
                @media (max-width: 991px) {
                    .page-layout {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        `;

        this.innerHTML = `
            ${style}
            <div class="container">
                <div class="page-layout">
                    <aside>
                        <app-sidebar data-source="news.json" data-filter-field="category"></app-sidebar>
                    </aside>

                    <main>
                        <h2 class="mb-4 pb-2 border-bottom" style="color: var(--royal-blue);">最新消息</h2>
                        <div id="news-list">
                            </div>
                    </main>
                </div>
            </div>
        `;
    }
}
customElements.define('news-page', NewsPage);