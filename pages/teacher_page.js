// pages/teacher_page.js
class TeacherPage extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initSidebarInteraction();
    }

    initSidebarInteraction() {
        const sidebar = this.querySelector('app-sidebar');
        sidebar.addEventListener('filter-select', (e) => {
            this.filterTeachers(e.detail.category);
        });
        this.filterTeachers('全部');
    }

    async filterTeachers(subject) {
        const container = this.querySelector('#teacher-list');
        container.innerHTML = '<div class="spinner-border text-primary"></div>';

        try {
            const res = await fetch('data/teachers.json'); // [cite: 118]
            let data = await res.json();

            // 篩選欄位變更為 subject
            if (subject !== '全部') {
                data = data.filter(item => item.subject === subject);
            }

            container.innerHTML = `<div class="row g-4">` + data.map(item => `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100 text-center p-3 shadow-sm border-0">
                        <div class="mx-auto bg-light rounded-circle mb-3 d-flex align-items-center justify-content-center" 
                             style="width: 120px; height: 120px; border: 3px solid var(--royal-blue);">
                             <span>Headshot</span>
                        </div>
                        <div class="card-body">
                            <h5 class="card-title fw-bold" style="color: var(--royal-blue);">${item.name}</h5>
                            <p class="text-primary mb-1">${item.title} <span class="text-muted">| ${item.subject}</span></p>
                            <p class="card-text small text-secondary mt-3">${item.intro}</p>
                        </div>
                    </div>
                </div>
            `).join('') + `</div>`;

        } catch (e) {
            container.innerHTML = '<p class="text-danger">資料載入失敗</p>';
        }
    }

    render() {
        // RWD 格線系統同上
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
                        <app-sidebar data-source="teachers.json" data-filter-field="subject"></app-sidebar>
                    </aside>

                    <main>
                        <h2 class="mb-4 pb-2 border-bottom" style="color: var(--royal-blue);">教學團隊</h2>
                        <div id="teacher-list"></div>
                    </main>
                </div>
            </div>
        `;
    }
}
customElements.define('teacher-page', TeacherPage);