document.addEventListener('DOMContentLoaded', function () {
    const popupContent = document.getElementById('popupContent');
    const popupIcon = document.getElementById('popupIcon');

    // Hiện popup khi hover vào icon
    popupIcon.addEventListener('click', function () {
        popupContent.style.display = popupContent.style.display === 'none' ? 'block' : 'none';
    });
});

// Hàm mở Google Maps
function openMap1() {
    window.open('https://maps.app.goo.gl/ygxkcTZCDzYzmG5b9?g_st=az', '_blank');
}
// Hàm mở Google Maps
function openMap2() {
    window.open('https://maps.app.goo.gl/ygxkcTZCDzYzmG5b9?g_st=az', '_blank');
}

// Hàm mở Google Maps
function openMap3() {
    window.open('https://maps.app.goo.gl/TAtpUMkFG29Yr3Yz6', '_blank');
}

