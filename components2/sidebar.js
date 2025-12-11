// components2/sidebar.js
class AppSidebar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    // 監聽屬性變化，當 data-source 改變時重新抓取資料
    static get observedAttributes() {
        return ['data-source', 'data-filter-field'];
    }

    connectedCallback() {
        this.render();
        this.loadCategories();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.loadCategories();
        }
    }

    async loadCategories() {
        const dataSource = this.getAttribute('data-source'); // 例如 'news.json'
        const filterField = this.getAttribute('data-filter-field'); // 例如 'category'

        if (!dataSource || !filterField) return;

        try {
            const response = await fetch(`data/${dataSource}`);
            const data = await response.json();

            // [cite: 61] 提煉分類：使用 Set 自動過濾出重複的類別
            const categories = new Set(data.map(item => item[filterField]));

            this.renderCategories(['全部', ...categories]); // 預設加入 '全部'
        } catch (error) {
            console.error('Sidebar error:', error);
        }
    }

    renderCategories(categories) {
        const container = this.shadowRoot.querySelector('.list-group');
        container.innerHTML = ''; // 清空

        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = 'list-group-item list-group-item-action';
            btn.textContent = cat;

            // [cite: 62-63] Web Components 事件通訊
            btn.addEventListener('click', () => {
                // 移除其他按鈕的 active 狀態
                container.querySelectorAll('button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // 發送事件給父頁面
                this.dispatchEvent(new CustomEvent('filter-select', {
                    detail: { category: cat },
                    bubbles: true,
                    composed: true // 關鍵：讓事件穿透 Shadow DOM
                }));
            });

            container.appendChild(btn);
        });

        // 預設選取第一個
        if (container.firstChild) container.firstChild.classList.add('active');
    }

    render() {
        this.shadowRoot.innerHTML = `
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
            <style>
                :host {
                    display: block;
                    /* [cite: 64-65] Desktop: 左側固定寬度 */
                    width: 100%;
                }
                .sidebar-title {
                    background-color: #002366; /* Royal Blue */
                    color: white;
                    padding: 15px;
                    border-radius: 5px 5px 0 0;
                    margin-bottom: 0;
                    font-weight: bold;
                }
                .list-group-item.active {
                    background-color: #CC0000; /* Royal Red */
                    border-color: #CC0000;
                }
                /* [cite: 66] Mobile: 上下排列時的樣式微調 */
                @media (max-width: 991px) {
                    :host {
                        margin-bottom: 20px;
                    }
                }
            </style>
            <div class="sidebar">
                <h4 class="sidebar-title">分類篩選</h4>
                <div class="list-group">
                    <button class="list-group-item list-group-item-action">載入中...</button>
                </div>
            </div>
        `;
    }
}
customElements.define('app-sidebar', AppSidebar);