const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    .then((data) => displayLessons(data.data));
};

const loadLevelWords = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => displayLevelWords(data.data));
};

const displayLevelWords = (words) => {
  const wordsContainer = document.getElementById("words-container");
  wordsContainer.innerHTML = "";

  if (words.length == 0) {
    wordsContainer.innerHTML = `
        <div class="font-bangla w-full space-y-3 col-span-full text-center">
          <img
            class="mx-auto"
            src="./assets/alert-error.png"
            alt="Alert Error"
          />
          <h2 class="text-[#79716b] text-sm">
            এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
          </h2>
          <h1 class="text-3xl">নেক্সট Lesson এ যান</h1>
        </div>
      `;
    return;
  }
  words.forEach((word) => {
    console.log(word);
    const div = document.createElement("div");
    div.innerHTML = `<div class="bg-white py-12 px-6 rounded-xl shadow-sm">
          <div class="text-center space-y-3 ">
            <h3 class="text-3xl font-bold">${
              word.word ? word.word : "পাওয়া যায়নি"
            }</h3>
            <p class="text-xl font-medium">Meaning / Pronunciation</p>
            <h4 class="text-3xl text-[#18181b] font-semibold font-bangla">
              "${
                word.meaning
                  ? word.meaning
                  : `<span class="text-red-500">পাওয়া যায়নি</span>`
              }"
            </h4>
          </div>
          <div class="flex justify-between mt-13">
            <button class="flex items-center bg-[#e0f2fe] hover:bg-[#81bce4] p-4 rounded-lg cursor-pointer">
              <i class="fa-solid fa-circle-info"></i>
            </button>
            <button class="flex items-center bg-[#e0f2fe] hover:bg-[#81bce4] p-4 rounded-lg cursor-pointer">
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
        </div>`;
    wordsContainer.appendChild(div);
  });
};
// loadLevelWords();

const displayLessons = (lessons) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  lessons.forEach((lesson) => {
    // console.log(lesson);
    const div = document.createElement("div");
    div.innerHTML = `
        <button onclick="loadLevelWords(${lesson.level_no})" class="btn btn-outline btn-primary">
            <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no} 
        </button>`;
    levelContainer.appendChild(div);
  });
};
loadLessons();
