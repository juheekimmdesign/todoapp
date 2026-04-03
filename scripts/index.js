// 1. 글쓰기 폼 초기 숨기기
// 2. + 버튼 클릭 시 글쓰기 폼 보이기
const writeForm = document.querySelector('#write_form');
const writeFab = document.querySelector('#write_fab');
const errMsg = writeForm.querySelector('.err_msg')
console.log(writeForm, writeFab, errMsg);

writeForm.style.display = 'none';//1
writeFab.addEventListener('click', function(e){//2
    e.preventDefault();
    writeForm.style.display = 'block';
})

// 글쓰기 폼에 엔터 클릭시
// 폼에 할일이 없다면 '입력하세요' 경고 출력
// 폼에 할일이 있다면 글쓰기 폼 닫히고 기존 할일 목록에 목록추가하기
const wrtieContens = document.querySelector('#write_contents');
const confirmBtn = document.querySelector('#confirm_btn');
console.log(wrtieContens, confirmBtn);

confirmBtn.addEventListener('click', function(){
    if(wrtieContens.value == ''){
        // HTML파일에 태그가 준비된 경우
        // errMsg.style.color ='#f00'
        // errMsg.textContent = '할일을 입력하세요';
        // HTML파일에 태그가 없고 JS에서 태그 객체로 생성한 경우
        const errMsg = document.createElement('p');
        errMsg.innerHTML = '할일을<em>입력하세요</em>';
        errMsg.style.color ='#f00'
        writeForm.appendChild(errMsg);
    }
    // 할일을 적은 상태일경우
    if(wrtieContens.value != ''){//textarea의 값이 빈 값이 아닌 경우 -> 참
        const allCon = document.querySelector('#all_con');//ol 선택(자식요소삽입위해 부모선택)
        const li = document.createElement('li');//생성위치(클릭이벤트 안 -> 클릭할때마다 생성)
        const dateA = document.createElement('a');//클릭할때마다 생성<a></a>
        const a = document.createElement('a');//클릭할때마다 생성<a></a>
        dateA.classList.add('date');//기존CSS의 디자인 통일을 위해 같은 이름 등록
        dateA.textContent = '04.03';//오늘 날짜 대입(문자열)
        dateA.href = '#';//a태그 생성시 속성없이 기본생성<a>, href속성 추가대입
        li.appendChild(dateA);//li부모 안 마지막자식위치에 날짜A 삽입(먼저 시작하는 순서)
        a.innerHTML = wrtieContens.value;//create생성한게 아닌 기존태그값을 대입
        li.appendChild(a);//날자 다음 순서로 삽입하는 create객체 삽입
        li.classList.add('contents4');//기존 클래스와 일치해서 디자인 적용목적
        li.classList.add('contents');//기존 클래스와 일치해서 디자인 적용목적
        allCon.appendChild(li);//allCon > li(3) > dateA(1) + a(2) 
        writeForm.style.display = 'none';//등록한 후 글쓰기팝업창 숨김
    }
})