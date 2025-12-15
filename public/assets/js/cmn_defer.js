window.addEventListener('DOMContentLoaded', (event) => {

    const $$html = document.documentElement;
    const $$body = document.body;

    const hsc = (text = '') => { // htmlspecialchars
        return text.replace(/["&'<>]/g, function (match) {
            return {
                '&': '&amp;',
                '\'': '&#39;',
                '"': '&quot;',
                '<': '&lt;',
                '>': '&gt;'
            } [match]
        })
    };


    (function () {
        //ページ内リンク
        document.querySelectorAll('a[href^="#"]:not([data-prevent-scroll])').forEach((link) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const target = document.querySelector(link.hash);
                target.setAttribute('tabindex', '-1');
                target.focus({
                    preventScroll: true
                });
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }, {});
        });

    }());

    (function () {
        const menus = document.querySelectorAll('.qa_q');
        menus.forEach((menu) => {
            menu.addEventListener('click', function () {
                const contents = this.nextElementSibling;
                menu.classList.toggle('open');
                contents.classList.toggle('open');
            });
        });
    }());


    (function () {
        window.addEventListener("scroll", function () {
            // アニメーションを実行したいエレメントを取得
            const elements = document.getElementsByClassName("analy-sec01_content02");
            const elements2 = document.getElementsByClassName("analy-form01");

            // 複数のエレメントに対して、アニメーションを実行する
            Array.prototype.forEach.call(elements, function (element) {
                // ウィンドウの上端とエレメントの上端の距離を取得
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                const btn = document.getElementsByClassName("fix_cta");

                // アニメーションの条件をチェック
                if (elementTop - windowHeight <= 0) {
                    // アニメーションを実行するためのコードをここに記述
                    Array.from(btn).forEach(function (element) {
                        element.classList.add('fix');
                    });
                } else {
                    Array.from(btn).forEach(function (element) {
                        element.classList.remove('fix');
                    });
                }
            });

            // 複数のエレメントに対して、アニメーションを実行する
            Array.prototype.forEach.call(elements2, function (element) {
                // ウィンドウの上端とエレメントの上端の距離を取得
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                const btn = document.getElementsByClassName("fix_cta");

                // アニメーションの条件をチェック
                if (elementTop - windowHeight <= 0) {
                    // アニメーションを実行するためのコードをここに記述
                    Array.from(btn).forEach(function (element) {
                        element.classList.add('nofix');
                    });
                } else {
                    Array.from(btn).forEach(function (element) {
                        element.classList.remove('nofix');
                    });
                }
            });
        });
    }());

}); //DOMContentLoaded
