function toFirstTab(){
    document.getElementById('tab1').style.display = 'block';
    document.getElementById('tab-btn1').classList = 'tab-btn active';

    document.getElementById('tab2').style.display = 'none';
    document.getElementById('tab-btn2').classList = 'tab-btn';
}

function toSecondTab(){
    document.getElementById('tab1').style.display = 'none';
    document.getElementById('tab-btn1').classList = 'tab-btn';

    document.getElementById('tab2').style.display = 'block';
    document.getElementById('tab-btn2').classList = 'tab-btn active';
}
