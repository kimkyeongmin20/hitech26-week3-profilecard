// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', () => {
    const linkButtons = document.querySelectorAll('.link-btn');

    linkButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const href = button.getAttribute('href');
            if (href.includes('your-blog-url') || href.includes('your-portfolio-url')) {
                e.preventDefault();
                alert('아직 등록되지 않은 링크입니다. 본인의 블로그/포트폴리오 주소로 변경해주세요!');
            }
        });
    });
});