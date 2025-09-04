const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    .then((data) => displayLessons(data.data));
};

const removeActive = () => {
  const lessonBtn = document.querySelectorAll(".lesson-btn");
  lessonBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const loadLevelWords = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive(); //remove all active class
      const btnClick = document.getElementById(`lesson-btn-${id}`);
      btnClick.classList.add("active");

      displayLevelWords(data.data); //pass data
    });
};

// we can also fetch use async await
const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};
const displayWordDetails = (details) => {
  // console.log();
  const detailsContainer = document.getElementById("details-container");
  const { word, pronunciation, meaning, sentence, synonyms } = details;

  detailsContainer.innerHTML = ` 
     <div class="space-y-8">
      <h1 class="text-4xl font-semibold">
        ${word} (<i class="fa-solid fa-microphone-lines"></i>:${pronunciation})
      </h1>
      <div class="space-y-4">
        <h3 class="font-semibold text-2xl">Meaning</h3>
        <h3 class="font-bangla font-medium text-2xl">${meaning}</h3>
      </div>
      <div class="space-y-4">
        <h3 class="font-semibold text-2xl">Example</h3>
        <p class="text-2xl">${sentence}</p>
      </div>
      <div class="space-y-4">
        <h3 class="font-bangla font-medium text-2xl">সমার্থক শব্দ গুলো</h3>
        <ul class="flex flex-wrap gap-3 list-none">
          <li
            class="bg-[#edf7ff] rounded-md border border-[#d7e4ef] px-5 py-2 text-xl"
          >
            enthusiastic
          </li>
          <li
            class="bg-[#edf7ff] rounded-md border border-[#d7e4ef] px-5 py-2 text-xl"
          >
            keen
          </li>
        </ul>
      </div>
    </div>
    `;
  document.getElementById("details_modal").showModal();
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
    // console.log(word);
    const div = document.createElement("div");
    div.innerHTML = `<div class="bg-white py-12 px-6 rounded-xl shadow-sm">
          <div class="text-center space-y-3 ">
            <h3 class="text-3xl font-bold">${
              word.word
                ? word.word
                : `<span class="text-red-500">পাওয়া যায়নি</span>`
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
            <button onclick="loadWordDetails(${
              word.id
            })" class="flex items-center bg-[#e0f2fe] hover:bg-[#81bce4] p-4 rounded-lg cursor-pointer">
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

const displayLessons = (lessons) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  lessons.forEach((lesson) => {
    // console.log(lesson);
    const div = document.createElement("div");
    div.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWords(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
            <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no} 
        </button>`;
    levelContainer.appendChild(div);
  });
};
loadLessons();
