// 一言
async function loadHitokoto(){
    try{
        const res = await fetch('https://v1.hitokoto.cn/?encode=json');
        const data = await res.json();
        document.getElementById('hitokoto_text').textContent = data.hitokoto;
        document.getElementById('hitokoto_from').textContent = data.from ? `—— ${data.from}` : '';
    }catch{
        document.getElementById('hitokoto_text').textContent = 'Failed to load.';
        document.getElementById('hitokoto_from').textContent = '';
    }
}
loadHitokoto();
setInterval(loadHitokoto, 30000);

// 音乐播放器
const musicList = [
    "https://save.aura.us.kg/Music/%E4%BC%8D%E7%8F%82%E7%8E%A5%20-%20%E6%B4%9B%E5%B8%8C%E6%9E%81%E9%99%90.mp3",
    "https://save.aura.us.kg/Music/%E6%B4%8B%E6%BE%9C%E4%B8%80%20-%20%E8%B0%81.mp3",
    "https://save.aura.us.kg/Music/%E8%AF%8D%E4%B8%8D%E8%BE%BE%E6%84%8F%20-%20%E6%9E%97%E5%BF%86%E8%8E%B2.mp3"
];
const player = document.getElementById('musicPlayer');
const icon = document.getElementById('playerIcon');

function playRandomMusic(){
    const index = Math.floor(Math.random() * musicList.length);
    player.src = musicList[index];
    player.play();
    icon.innerHTML = '<rect x="16" y="12" width="10" height="40"/><rect x="38" y="12" width="10" height="40"/>';
}

function toggleMusic(){
    if(player.paused){
        if(!player.src) playRandomMusic();
        else player.play();
        icon.innerHTML = '<rect x="16" y="12" width="10" height="40"/><rect x="38" y="12" width="10" height="40"/>';
    } else {
        player.pause();
        icon.innerHTML = '<polygon points="16,12 16,52 48,32"/>';
    }
}

player.addEventListener('ended', playRandomMusic);

// 控制面板
const controlsToggle = document.getElementById('controlsToggle');
const controlsPanel = document.getElementById('controlsPanel');
const opacityRange = document.getElementById('opacityRange');
const blurRange = document.getElementById('blurRange');

controlsToggle.addEventListener('click', () => {
    controlsPanel.classList.toggle('show');
});

opacityRange.addEventListener('input', () => {
    document.documentElement.style.setProperty('--overlay-opacity', opacityRange.value);
});
blurRange.addEventListener('input', () => {
    document.documentElement.style.setProperty('--overlay-blur', blurRange.value + 'px');
});
