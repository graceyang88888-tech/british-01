// pages/about_page.js
class AboutPage extends HTMLElement {
    connectedCallback() {
        this.render();
    }

    render() {
        this.innerHTML = `
            <div class="container py-5">
                <h2 class="text-center mb-5 fw-bold" style="color: var(--royal-blue);">關於英國皇家幼兒園</h2>
                
                <div class="row align-items-center mb-5">
                    <div class="col-md-6 mb-3 mb-md-0">
                        <img src="images/2.jpg" class="img-fluid rounded shadow" style="width:100%; height:auto;" alt="教育理念">
                    </div>
                    <div class="col-md-6">
                        <h3>教育理念</h3>
                        <p class="lead">以愛為本，啟發潛能</p>
                        <p>我們深信每個孩子都是獨一無二的寶石。在英國皇家幼兒園，我們引入國際化的教學視野，結合在地文化，培養孩子具備全球視野與品格素養。</p>
                    </div>
                </div>
            </div>

            <section class="parallax-section position-relative py-5" 
                style="background: fixed url('images/5.jpg') center/cover no-repeat; min-height: 400px;">
                <div class="overlay position-absolute top-0 start-0 w-100 h-100" style="background-color: rgba(0, 35, 102, 0.7);"></div>
                <div class="container position-relative text-white h-100 d-flex flex-column justify-content-center align-items-center text-center" style="min-height: 300px;">
                    <h3 class="display-5">專業師資．優質環境</h3>
                    <p class="fs-4 mt-3">給孩子最好的起跑點</p>
                </div>
            </section>

            <div class="container py-5">
                <div class="row">
                    <div class="col-12 text-center">
                        <h3>我們的承諾</h3>
                        <p class="mt-3 mx-auto" style="max-width: 800px;">
                            我們承諾提供最安全的校園環境、最營養的餐點規劃、以及最富愛心的引導教學。讓家長放心，讓孩子開心。
                        </p>
                    </div>
                </div>
            </div>
        `;
    }
}
customElements.define('about-page', AboutPage);