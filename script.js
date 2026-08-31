// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggleBtn.querySelector('i');

    // 1. 저장된 테마 설정 불러오기 (로컬 스토리지 연동)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    // 2. 다크모드 / 라이트모드 전환 버튼 클릭 이벤트
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun'); // 해 아이콘으로 변경
        } else {
            localStorage.setItem('theme', 'light');
            icon.classList.replace('fa-sun', 'fa-moon'); // 달 아이콘으로 변경
        }
    });

    // 3. 링크 버튼 미등록 안내 처리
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