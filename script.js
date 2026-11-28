// فتح الموقع بالباسورد
function unlock() {
  const passwordInput = document.getElementById("password");
  const error = document.getElementById("error");

  if (passwordInput.value === "A5oyaa") {

    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("main").classList.remove("hidden");

    error.textContent = "";

    // تشغيل الأغنية الأصلية
    document.getElementById("musicPlayer").innerHTML = `
      <iframe
        width="0"
        height="0"
        src="https://www.youtube.com/embed/GvnKzzY1x34?autoplay=1"
        title="Music Player"
        allow="autoplay; encrypted-media">
      </iframe>
    `;

    updateCounter();

  } else {
    error.textContent = "الباسورد غلط، حاول تاني ❤️";
    passwordInput.value = "";
    passwordInput.focus();
  }
}


// حساب مدة الصداقة من 1 يناير 2022
function updateCounter() {
  const counter = document.getElementById("counter");

  if (!counter) return;

  const startDate = new Date(2022, 0, 1);
  const now = new Date();

  const difference = now - startDate;

  if (difference < 0) {
    counter.textContent = "بداية حكايتنا لسه جاية ❤️";
    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  counter.textContent =
    `${days} يوم ❤️ ${hours} ساعة ${minutes} دقيقة`;
}

setInterval(updateCounter, 60000);


// الصور العشرين
const memories = [
  "images/memory1.jpg.jpg",
  "images/memory2.jpg.jpg",
  "images/memory4 (1).jpg",
  "images/memory4 (2).jpg",
  "images/memory5.jpg.jpg",
  "images/memory6.jpg.jpg",
  "images/memory7.jpg.jpg",
  "images/memory8.jpg.jpg",
  "images/memory10 (1).jpg",
  "images/memory10 (2).jpg",
  "images/memory11.jpg.jpg",
  "images/memory12.jpg.jpg",
  "images/memory13.jpg.jpg",
  "images/memory14.jpg",
  "images/memory14.jpg.jpg",
  "images/memory15.jpg.jpg",
  "images/memory16.jpg.jpg",
  "images/memory17.jpg.jpg",
  "images/memory18.jpg.jpg",
  "images/memory19.jpg.jpg"
];

let currentMemoryIndex = 0;


// فتح معرض الصور
function showMemories() {
  const gallery = document.getElementById("memoryGallery");
  const button = document.getElementById("memoryButton");

  gallery.style.display = "block";
  button.style.display = "none";

  currentMemoryIndex = 0;
  updateMemory();

  gallery.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}


// عرض الصورة
function updateMemory() {
  const image = document.getElementById("currentMemory");
  const counter = document.getElementById("memoryCounter");

  image.src = memories[currentMemoryIndex];

  counter.textContent =
    `${currentMemoryIndex + 1} / ${memories.length}`;
}


// الصورة التالية
function nextMemory() {
  currentMemoryIndex++;

  if (currentMemoryIndex >= memories.length) {
    currentMemoryIndex = 0;
  }

  updateMemory();
}


// الصورة السابقة
function previousMemory() {
  currentMemoryIndex--;

  if (currentMemoryIndex < 0) {
    currentMemoryIndex = memories.length - 1;
  }

  updateMemory();
}


// فتح الموقع بزر Enter
document.addEventListener("DOMContentLoaded", function () {

  const passwordInput = document.getElementById("password");

  if (passwordInput) {
    passwordInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        unlock();
      }
    });
  }

});