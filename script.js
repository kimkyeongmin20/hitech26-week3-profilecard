// DOM 요소가 완전히 로드된 후 실행
document.addEventListener('DOMContentLoaded', () => {
    const contactBtn = document.getElementById('contact-btn');

    // '연락하기' 버튼 클릭 시 이벤트 처리
    contactBtn.addEventListener('click', () => {
        alert('방문해 주셔서 감사합니다! 메일(kimkyeongmin20@example.com)로 문의해 주세요.');
    });
});