// 1. 페이지가 열리면 저장된 습관 불러오기
window.onload = () => {
    const savedHabits = JSON.parse(localStorage.getItem('habits')) || [];
    savedHabits.forEach(habit => renderHabit(habit));
};

// 2. 습관 추가 함수
function addHabit() {
    const input = document.getElementById('habitInput');
    if (!input.value) return;

    const habitText = input.value;
    renderHabit(habitText); // 화면에 그리기
    saveHabit(habitText);   // 로컬 스토리지에 저장
    input.value = '';
}

// 3. 화면에 리스트 그려주는 함수
function renderHabit(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <span class="delete-btn" onclick="removeHabit(this)">삭제</span>
    `;
    document.getElementById('habitList').appendChild(li);
}

// 4. 로컬 스토리지에 데이터 저장 (Web Storage 활용 핵심)
function saveHabit(text) {
    const habits = JSON.parse(localStorage.getItem('habits')) || [];
    habits.push(text);
    localStorage.setItem('habits', JSON.stringify(habits));
}

// 5. 습관 삭제 기능
function removeHabit(element) {
    const text = element.previousElementSibling.innerText;
    element.parentElement.remove();
    
    let habits = JSON.parse(localStorage.getItem('habits'));
    habits = habits.filter(h => h !== text);
    localStorage.setItem('habits', JSON.stringify(habits));
}