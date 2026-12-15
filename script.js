
/* ========================================
   1. KHAI BÁO CÁC PHẦN TỬ HTML
======================================== */

const openButton = document.getElementById("openButton");
const backButton = document.getElementById("backButton");

const welcome = document.getElementById("welcome");
const invitation = document.getElementById("invitation");

const sections = document.querySelectorAll(".invite-section");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let isOpening = false;
let revealObserver = null;


/* ========================================
   2. CUỘN VỀ ĐẦU TRANG
======================================== */

function scrollToTop() {

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });

}


/* ========================================
   3. HIỆU ỨNG KHI CUỘN TRANG
======================================== */

function initializeScrollAnimation() {

    // Không sử dụng animation khi bật chế độ
    // giảm chuyển động hoặc trình duyệt không hỗ trợ

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    // Ngắt observer cũ nếu đã tồn tại

    if (revealObserver) {
        revealObserver.disconnect();
    }

    // Tạo IntersectionObserver mới

    revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Chỉ chạy animation một lần
                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    // Theo dõi các phần nội dung

    sections.forEach(function (section) {

        section.classList.remove("visible");
        section.classList.add("reveal");

        revealObserver.observe(section);

    });

}


/* ========================================
   4. HIỆU ỨNG MỞ PHONG THƯ
======================================== */

openButton.addEventListener("click", function () {

    // Ngăn nhấn nhiều lần

    if (isOpening) return;

    isOpening = true;

    startMusic();

    // Mở nắp phong thư

    openButton.classList.add("open");

    // Chờ animation mở thư hoàn thành

    setTimeout(function () {

        // Làm mờ màn hình chào mừng

        welcome.classList.add("fade-out");

        setTimeout(function () {

            // Ẩn phong thư

            welcome.hidden = true;

            // Hiển thị thiệp mời

            invitation.hidden = false;

            // Cuộn về đầu trang

            scrollToTop();

            // Khởi tạo hiệu ứng xuất hiện

            initializeScrollAnimation();

            // Đưa focus đến tiêu đề

            invitation.querySelector("h1").focus({
                preventScroll: true
            });

        }, reducedMotion ? 0 : 400);

    }, reducedMotion ? 0 : 1800);

});


/* ========================================
   5. HIỆU ỨNG ĐÓNG THIỆP
======================================== */

backButton.addEventListener("click", function () {

    stopMusic();

    // Dừng theo dõi hiệu ứng cuộn trang

    if (revealObserver) {

        revealObserver.disconnect();
        revealObserver = null;

    }

    // Khôi phục trạng thái các phần nội dung

    sections.forEach(function (section) {

        section.classList.remove("reveal");
        section.classList.remove("visible");

    });

    // Ẩn nội dung thiệp

    invitation.hidden = true;

    // Hiển thị lại phong thư

    welcome.hidden = false;

    welcome.classList.remove("fade-out");
    openButton.classList.remove("open");

    // Cho phép mở thiệp lại

    isOpening = false;

    // Cuộn về đầu trang

    scrollToTop();

    // Đưa focus về phong thư

    openButton.focus({
        preventScroll: true
    });

});


/* ========================================
   6. XỬ LÝ NHẠC NỀN
======================================== */

const backgroundMusic =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");


// Âm lượng nhạc nền: 40%

backgroundMusic.volume = 0.4;


// Cập nhật trạng thái nút nhạc

function updateMusicButton() {

    const isPlaying = !backgroundMusic.paused;

    musicButton.classList.toggle(
        "playing",
        isPlaying
    );

    musicButton.setAttribute(
        "aria-pressed",
        String(isPlaying)
    );

    musicButton.setAttribute(
        "aria-label",
        isPlaying ? "Tắt nhạc nền" : "Bật nhạc nền"
    );

}


// Phát nhạc

function startMusic() {

    backgroundMusic.play().catch(function (error) {

        console.log("Không thể phát nhạc:", error);

        updateMusicButton();

    });

}


// Tạm dừng nhạc

function stopMusic() {

    backgroundMusic.pause();

}


// Thay đổi trạng thái nút theo trạng thái âm thanh

backgroundMusic.addEventListener(
    "playing",
    updateMusicButton
);

backgroundMusic.addEventListener(
    "pause",
    updateMusicButton
);


// Bật hoặc tắt nhạc khi nhấn nút

musicButton.addEventListener("click", function () {

    if (backgroundMusic.paused) {

        startMusic();

    } else {

        stopMusic();

    }

});


/* ========================================
   7. ĐỒNG HỒ ĐẾM NGƯỢC
======================================== */

// NGÀY TỐT NGHIỆP MẪU
// Thay bằng thời gian tổ chức thực tế của bạn

const graduationDate = new Date(
    "2026-12-27T15:00:00+07:00"
).getTime();

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownMessage =
    document.getElementById("countdown-message");

let countdownTimer;


// Định dạng số thành hai chữ số

function formatNumber(number) {

    return String(number).padStart(2, "0");

}


// Cập nhật đồng hồ

function updateCountdown() {

    const now = new Date().getTime();

    const distance = graduationDate - now;

    // Khi đã đến thời gian tốt nghiệp

    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownMessage.textContent =
            "Ngày đặc biệt đã đến!";

        clearInterval(countdownTimer);

        return false;

    }


    // Tính tổng số giây còn lại

    const totalSeconds = Math.ceil(distance / 1000);


    // Tính số ngày

    const days = Math.floor(
        totalSeconds / 86400
    );


    // Tính số giờ

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );


    // Tính số phút

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );


    // Tính số giây

    const seconds = totalSeconds % 60;


    // Cập nhật giao diện

    daysElement.textContent = formatNumber(days);

    hoursElement.textContent = formatNumber(hours);

    minutesElement.textContent = formatNumber(minutes);

    secondsElement.textContent = formatNumber(seconds);

    return true;

}


// Cập nhật ngay khi tải trang

if (updateCountdown()) {

    // Tự cập nhật sau mỗi giây

    countdownTimer = setInterval(
        updateCountdown,
        1000
    );

}


/* ========================================
   8. CÁ NHÂN HÓA TÊN KHÁCH MỜI
======================================== */

// Lấy các tham số trên đường link

const urlParams = new URLSearchParams(
    window.location.search
);


// Đọc giá trị của tham số guest

const guestName = (urlParams.get("guest") || "")
    .trim()
    .slice(0, 80);


// Lấy các phần tử hiển thị tên khách mời

const welcomeGuestElement =
    document.getElementById("welcomeGuest");

const guestNameElement =
    document.getElementById("guestName");


// Kiểm tra tên khách mời

if (guestName !== "") {

    // Thay tên ở màn hình phong thư

    welcomeGuestElement.textContent = guestName;


    // Thay tên bên trong thiệp

    guestNameElement.textContent = guestName;

} else {

    // Sử dụng tên mặc định

    welcomeGuestElement.textContent = "Bạn";

    guestNameElement.textContent =
        "Bạn và những người thân yêu";

}


/* ========================================
   9. TẠO LINK KHÁCH MỜI
======================================== */

function createGuestLink(name) {

    if (!name.trim()) {
        throw new Error("Vui lòng nhập tên khách mời");
    }

    const url = new URL(window.location.href);

    url.hash = "";

    url.searchParams.set("guest", name.trim());

    return url.toString();

}


/* ========================================
   10. KẾT NỐI BIỂU MẪU RSVP
======================================== */

const RSVP_URL = "https://script.google.com/macros/s/AKfycbwXHvqHlsxnJ7Rj9lEercINKU1sd2SpOD8a2GcDtfW76AtK3rUY3l4kWRnU0XoC0V-X/exec";

const rsvpFrame =
    document.getElementById("rsvpFrame");

const rsvpLink =
    document.getElementById("rsvpLink");

const rsvpSetupMessage =
    document.getElementById("rsvpSetupMessage");


// Kiểm tra đã cấu hình URL hay chưa

if (RSVP_URL.startsWith("https://script.google.com/")) {

    const rsvpUrl = new URL(RSVP_URL);


    // Truyền tên khách mời sang biểu mẫu

    if (guestName) {

        rsvpUrl.searchParams.set(
            "guest",
            guestName
        );

    }


    // Hiển thị biểu mẫu

    rsvpFrame.src = rsvpUrl.toString();

    rsvpFrame.hidden = false;


    // Đường link dự phòng

    rsvpLink.href = rsvpUrl.toString();

    rsvpLink.hidden = false;

    rsvpSetupMessage.hidden = true;

}





