// pages/course_page.js
class CoursePage extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initSidebarInteraction();
    }

    initSidebarInteraction() {
        const sidebar = this.querySelector('app-sidebar');
        // 監聽側邊欄點擊事件
        sidebar.addEventListener('filter-select', (e) => {
            this.filterCourses(e.detail.category);
        });
        // 初始載入全部
        this.filterCourses('全部');
    }

    async filterCourses(category) {
        const container = this.querySelector('#course-list');
        container.innerHTML = '<div class="spinner-border text-primary"></div>';

        try {
            const res = await fetch('data/courses.json'); // [cite: 114]
            let data = await res.json();

            // 篩選邏輯
            if (category !== '全部') {
                data = data.filter(item => item.category === category);
            }

            // 生成課程卡片 grid
            container.innerHTML = `<div class="row g-4">` + data.map(item => `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 shadow-sm border-0">
                        <div class="bg-light d-flex align-items-center justify-content-center" style="height: 150px; color: #999;">
                            <span>課程圖片</span> 
                        </div>
                        <div class="card-body">
                            <div class="d-flex justify-content-between mb-2">
                                <span class="badge bg-success">${item.category}</span>
                                <small class="text-muted">${item.teacher}</small>
                            </div>
                            <h5 class="card-title text-dark">${item.name}</h5>
                            <p class="card-text small">${item.desc}</p>
                        </div>
                        <div class="card-footer bg-white border-top-0">
                            <button class="btn btn-outline-primary w-100 btn-sm">課程詳情</button>
                        </div>
                    </div>
                </div>
            `).join('') + `</div>`;

        } catch (e) {
            container.innerHTML = '<p class="text-danger">資料載入失敗</p>';
        }
    }

    render() {
        // [cite: 64-66] RWD 格線系統：Desktop 雙欄 / Mobile 單欄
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
                        <app-sidebar data-source="courses.json" data-filter-field="category"></app-sidebar>
                    </aside>

                    <main>
                        <h2 class="mb-4 pb-2 border-bottom" style="color: var(--royal-blue);">教學課程</h2>
                        <div id="course-list"></div>
                    </main>
                </div>
            </div>
        `;
    }
}
customElements.define('course-page', CoursePage);