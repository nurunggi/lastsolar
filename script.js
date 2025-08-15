let lastButton = null; // 2 → 3 순서 저장용
function showScreen(title, img, extraButtonsHTML = "") {
    document.body.innerHTML = `
        <h1>${title}</h1>
        <img src="${img}" alt="${title}" width="300">
        <br>
        ${extraButtonsHTML}
        <br>
        <button id="backBtn">뒤로가기</button>
    `;

    // 뒤로가기 버튼 이벤트
    document.getElementById('backBtn').addEventListener('click', () => {
        location.reload();
    });
}

// 1번 버튼 클릭 → 사진 + 추가 버튼 화면
document.getElementById('btn1').addEventListener('click', () => {
    const extraButtons1 = `
        <button id="subBtn1">위치 1</button>
        <button id="subBtn2">위치 2</button>
    `;
    showScreen('', '', extraButtons1);

    // 새로 생성된 버튼 이벤트 연결
    document.getElementById('subBtn1').addEventListener('click', () => {
        lastButton = 2;
    });
    document.getElementById('subBtn2').addEventListener('click', () => {
        if (lastButton === 2) {
        showScreen('', '비교.png');
        lastButton = null;
    }
    });
});

document.getElementById('btn2').addEventListener('click', () => {
    const extraButtons2 = `
        <button id="시간별 측정">시간별</button>
        <button id="주간 측정">주간</button>
        <button id="예측 요금">요금</button>
    `;
showScreen('', '', extraButtons2);

    // 새로 생성된 버튼 이벤트 연결
    document.getElementById('시간별 측정').addEventListener('click', () => {
        showScreen('', '시간별.png');
    });
    document.getElementById('주간 측정').addEventListener('click', () => {
        showScreen('', '주간.png');
    });
    document.getElementById('예측 요금').addEventListener('click', () => {
       showScreen('', '요금.png');
    });
});

document.getElementById('btn3').addEventListener('click', () => {
    showScreen('두 번째 화면 - 버튼 3', 'sample3.jpg');
});

document.getElementById('btn4').addEventListener('click', () => {
    alert("이것도 관상용입니다 😏");
});
