// 1. 페이지 로드 시 기존 데이터 불러오기 (Web Storage)
window.onload = () => {
    const savedHabits = JSON.parse(localStorage.getItem('habits')) || [];
    savedHabits.forEach(habit => renderHabit(habit));
};

// 2. 습관 추가 함수
async function addHabit() {
    const input = document.getElementById('habitInput');
    if (!input.value) return;

    const habitText = input.value;

    // --- [추가된 부분: 서버 DBMS에 저장 요청] ---
    try {
        await fetch('/api/habits', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: habitText })
        });
        console.log("DB 저장 성공!");
    } catch (err) {
        console.error("DB 저장 실패:", err);
    }
    // ------------------------------------------

    renderHabit(habitText); // 화면에 그리기
    saveToLocalStorage(habitText); // Web Storage에 저장 (과제 요건)
    input.value = '';
}

// 3. 화면에 그리기
function renderHabit(text) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${text}</span><span class="delete-btn" onclick="this.parentElement.remove()">삭제</span>`;
    document.getElementById('habitList').appendChild(li);
}

// 4. LocalStorage 저장
function saveToLocalStorage(text) {
    const habits = JSON.parse(localStorage.getItem('habits')) || [];
    habits.push(text);
    localStorage.setItem('habits', JSON.stringify(habits));
}