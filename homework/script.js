//====================功能①：倒计时====================
const target = new Date('2026-07-04 00:00:00');
function updateCountdown() {
  const now = new Date();
  const diff = target - now;
  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  const hours = Math.floor(diff / 1000 / 60 / 60 % 24);
  const minutes = Math.floor(diff / 1000 / 60 % 60);
  const seconds = Math.floor(diff / 1000 % 60);
  document.querySelector('#day').innerText = days;
  document.querySelector('#hour').innerText = hours;
  document.querySelector('#min').innerText = minutes;
  document.querySelector('#sec').innerText = seconds;
}
updateCountdown();
setInterval(updateCountdown,1000);

//====================功能②：Tab切换====================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
tabBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
        tabBtns.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        let type = btn.dataset.type;
        tabContents.forEach(item=>item.classList.remove('active'));
        document.querySelector(`.tab-content[data-type="${type}"]`).classList.add('active');
    })
})

//====================功能④：暗黑模式====================
const darkBtn = document.querySelector('#darkBtn');
darkBtn.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    if(darkBtn.innerText.includes('暗黑')){
        darkBtn.innerText = '☀️ 亮色';
    }else{
        darkBtn.innerText = '🌙 暗黑';
    }
})

//====================功能⑤：轮播图====================
const workArr = [
    {img:'./images/1.png',title:'偷菜'},
    {img:'./images/selfie1.png',title:'自拍照1'},
    {img:'./images/selfie2.png',title:'自拍照2'},
    {img:'./images/selfie3.png',title:'自拍照3'}
]
const carouselBox = document.querySelector('.carousel-box');
const dotWrap = document.querySelector('.dot-group');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;
function render(){
    let str = '';
    let dotStr = '';
    workArr.forEach((item,i)=>{
        str += `<div class="work-card">
                    <div class="work-cover" style="background-image:url(${item.img});background-size:cover;background-position:center;"></div>
                    <p>${item.title}</p>
                </div>`;
        dotStr += `<span class="${i===index?'active':''}" data-idx="${i}"></span>`;
    })
    carouselBox.innerHTML = str;
    dotWrap.innerHTML = dotStr;
    carouselBox.style.transform = `translateX(-${index * (100/3)}%)`;
}
render();
prev.addEventListener('click',()=>{
    index--;
    if(index < 0) index = workArr.length -1;
    render();
})
next.addEventListener('click',()=>{
    index++;
    if(index >= workArr.length) index = 0;
    render();
})
dotWrap.addEventListener('click',(e)=>{
    if(e.target.tagName === 'SPAN'){
        index = Number(e.target.dataset.idx);
        render();
    }
})

//====================功能⑦：学习时间轴====================
const timeline = [
  { week:'第2周', title:'HTML 基础结构与常用标签', desc:'第一次看着空白页面慢慢变成有内容的网页' },
  { week:'第4周', title:'CSS 基础选择器与文字样式', desc:'学会给网页化妆，感觉很神奇' },
  { week:'第6周', title:'CSS 盒子模型与浮动', desc:'终于理解网页排版的核心逻辑' },
  { week:'第8周', title:'Flex 弹性布局', desc:'页面排版变得轻松又整齐' },
  { week:'第10周', title:'Grid 网格布局', desc:'多列布局终于不用再头疼' },
  { week:'第12周', title:'JavaScript 基础语法', desc:'第一次让网页有了交互和生命' },
  { week:'第14周', title:'DOM 操作与事件', desc:'可以用 JS 控制整个页面了' },
  { week:'第16周', title:'AJAX 与 fetch', desc:'学会从文件读取数据，太酷了' }
];

const tContainer = document.querySelector('.timeline');
timeline.forEach(item => {
  const node = document.createElement('div');
  node.className = 'tl-node';
  node.innerHTML = `
    <span class='tl-week'>${item.week}</span>
    <h4>${item.title}</h4>
    <p>${item.desc}</p>
  `;
  tContainer.appendChild(node);
});

//====================功能⑥：AJAX 留言板（V7.0）====================
const msgInput = document.querySelector('#msgInput');
const numSpan = document.querySelector('#num');
const sendBtn = document.querySelector('#send');
const msgList = document.querySelector('#msgList');

msgInput.addEventListener('input',()=>{
    numSpan.innerText = msgInput.value.length;
})

function renderMessage(msg) {
  msgList.innerHTML += `
    <div class="msg-item">
      <strong>${msg.name}</strong>：${msg.content} 
      <small>(${msg.time})</small>
      <button class="del">删除</button>
    </div>
  `;
}

// 加载 JSON 留言
async function loadMessages() {
  try {
    const res = await fetch('data/messages.json');
    const data = await res.json();
    data.forEach(msg => renderMessage(msg));
  } catch (err) {
    msgList.innerHTML = '<p>留言加载失败</p>';
  }
}
loadMessages();

// 发布留言
function pushMsg(){
    let val = msgInput.value.trim();
    if(!val) return;
    const now = new Date().toLocaleDateString();
    renderMessage({
      name: "我",
      content: val,
      time: now
    });
    msgInput.value = '';
    numSpan.innerText = 0;
}
sendBtn.addEventListener('click',pushMsg);
msgInput.addEventListener('keydown',(e)=>{
    if(e.key === 'Enter') pushMsg();
})

// 删除
msgList.addEventListener('click',(e)=>{
    if(e.target.classList.contains('del')){
        e.target.parentElement.remove();
    }
})