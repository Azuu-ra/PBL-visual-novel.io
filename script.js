// =========================
// INTRO DIALOG
// =========================

const introDialog = [

`Halo! Aku Yopipi !!! 

Aku alien yang turun ke Bumi untuk belajar tentang manusia. Selama perjalananku, aku menemukan banyak hal menarik, dan sekarang aku ingin membagikan apa yang sudah kupelajari kepada kamu.`,

`Oh iya, sekarang aku sudah semester 15 di salah satu kampus di Bumi.

Jangan tanya kenapa lama ya...

itu cerita yang cukup panjang. 

Media pembelajaran ini dibuat bersama timku, para pejuang semester 15 yang sudah bertarung melawan tugas, revisi, deadline, dan ujian sejak zaman dinosaurus akademik masih berkeliaran.

T-T`,

`Di sini kita tidak hanya membaca materi, tetapi juga berdiskusi, bertanya, dan memecahkan masalah bersama.

Tujuanku sederhana :

membantu kamu memahami materi dengan cara yang lebih menyenangkan.`,

`Selama belajar nanti, kita akan menggunakan sistem percakapan interaktif.

Jadi kamu tidak hanya menghafal materi, tetapi juga memahami konsep di baliknya.

Cara belajarnya gampang kok!

   • Baca penjelasan yang kuberikan.
   • Pilih pertanyaan yang ingin kamu ajukan.
   • Ikuti alur diskusi sampai selesai.
   • Kerjakan kuis di akhir materi.`,

`Setelah menyelesaikan pembelajaran ini, aku harap kamu mampu:

   • Memahami konsep utama pada materi yang dipelajari.
   • Menjelaskan kembali materi dengan bahasamu sendiri.
   • Menyelesaikan soal-soal sederhana yang berkaitan dengan materi.
   • Menghubungkan materi dengan kehidupan sehari-hari.`,

`Nah, kalau begitu semuanya sudah siap !
Aku akan menemanimu selama proses belajar ini.
Sekarang pilih tema yang ingin kamu pelajari dan mari mulai petualangan kita!
  Yoforia Obisa!!! `

];

const themes = [

  // =========================
  // TEMA 1
  // =========================

  {
    nama: "Tata Surya",
    gambar:"aset gambar/tatasurya.jpg",
    deskripsi:
    "Pelajari rotasi bumi, revolusi bumi, dan sistem tata surya.",

    materials: [

      // =========================
      // MATERI 1
      // =========================

      {
  title: "Rumah Kita Bernama Bumi",

  description:
  "Mengapa Bumi menjadi tempat tinggal bagi manusia dan makhluk hidup lainnya?",

  start: {

    tutor:
    "Halo penjelajah! 🌍 Tahukah kamu bahwa Bumi adalah satu-satunya planet yang diketahui memiliki kehidupan? Yuk kita cari tahu lebih banyak tentang rumah kita ini!",

    choices: [

{
  text: "Kenapa Bumi bisa dihuni?",

  response: {

    tutor:
    "Bumi bisa dihuni karena memiliki udara, air, dan suhu yang cocok bagi makhluk hidup. Tanpa ketiga hal itu, kehidupan akan sangat sulit berkembang.",

    choices: [

      {
        text: "Apakah semua planet punya air?",

        response: {

          tutor:
          "Tidak. Beberapa planet memiliki es atau jejak air, tetapi tidak semuanya memiliki air dalam bentuk yang bisa digunakan makhluk hidup seperti di Bumi.",

          choices: [

            {
              text: "Kalau tidak ada udara bagaimana?",

              response: {

                tutor:
                "Tanpa udara, manusia dan hewan tidak bisa bernapas. Tumbuhan juga akan kesulitan hidup. Itulah sebabnya udara sangat penting bagi kehidupan.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      },

      {
        text: "Kalau tidak ada udara bagaimana?",

        response: {

          tutor:
          "Tanpa udara, manusia dan hewan tidak bisa bernapas. Tumbuhan juga akan kesulitan hidup. Itulah sebabnya udara sangat penting bagi kehidupan.",

          choices: [

            {
              text: "Apakah semua planet punya air?",

              response: {

                tutor:
                "Tidak. Beberapa planet memiliki es atau jejak air, tetapi tidak semuanya memiliki air dalam bentuk yang bisa digunakan makhluk hidup seperti di Bumi.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      }

    ]
  }
},

{
  text: "Apa yang membuat Bumi istimewa?",

  response: {

    tutor:
    "Bumi memiliki lautan yang luas, udara yang melindungi dari radiasi berbahaya, serta suhu yang pas. Kombinasi ini membuat Bumi sangat istimewa dibanding banyak planet lainnya.",

    choices: [

      {
        text: "Apakah Bumi planet terbesar?",

        response: {

          tutor:
          "Bukan. Planet terbesar di tata surya adalah Jupiter. Namun besar bukan berarti paling nyaman untuk ditinggali ya.",

          choices: [

            {
              text: "Apakah Bumi paling dekat Matahari?",

              response: {

                tutor:
                "Bukan juga. Planet yang paling dekat dengan Matahari adalah Merkurius. Jika Bumi terlalu dekat ke Matahari, suhu di sini bisa menjadi sangat panas.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      },

      {
        text: "Apakah Bumi paling dekat Matahari?",

        response: {

          tutor:
          "Bukan juga. Planet yang paling dekat dengan Matahari adalah Merkurius. Jika Bumi terlalu dekat ke Matahari, suhu di sini bisa menjadi sangat panas.",

          choices: [

            {
              text: "Apakah Bumi planet terbesar?",

              response: {

                tutor:
                "Bukan. Planet terbesar di tata surya adalah Jupiter. Namun besar bukan berarti paling nyaman untuk ditinggali ya.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      }

    ]
  }
},

{
  text: "Berapa umur Bumi?",

  response: {

    tutor:
    "Para ilmuwan memperkirakan umur Bumi sekitar 4,5 miliar tahun. Wah, jauh lebih tua daripada umur Yopipi yang masih mahasiswa semester 15. 😆",

    choices: [

      {
        text: "Siapa yang menghitung umur Bumi?",

        response: {

          tutor:
          "Ilmuwan menghitung umur Bumi dengan mempelajari batuan tua dan meteorit menggunakan metode ilmiah khusus.",

          choices: [

            {
              text: "Apakah dinosaurus hidup sejak awal Bumi?",

              response: {

                tutor:
                "Tidak. Dinosaurus baru muncul jauh setelah Bumi terbentuk. Jadi saat Bumi masih sangat muda, dinosaurus belum ada.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      },

      {
        text: "Apakah dinosaurus hidup sejak awal Bumi?",

        response: {

          tutor:
          "Tidak. Dinosaurus baru muncul jauh setelah Bumi terbentuk. Jadi saat Bumi masih sangat muda, dinosaurus belum ada.",

          choices: [

            {
              text: "Siapa yang menghitung umur Bumi?",

              response: {

                tutor:
                "Ilmuwan menghitung umur Bumi dengan mempelajari batuan tua dan meteorit menggunakan metode ilmiah khusus.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      }

    ]
  }
}

]
  },

  quiz: [

    {
      question:
      "Planet tempat manusia tinggal adalah...",

      options: [
        "Mars",
        "Bumi",
        "Jupiter",
        "Venus"
      ],

      answer:
      "Bumi"
    },

    {
      question:
      "Salah satu alasan Bumi bisa dihuni adalah karena memiliki...",

      options: [
        "Udara",
        "Cincin",
        "Lava di mana-mana",
        "Badai raksasa"
      ],

      answer:
      "Udara"
    },

    {
      question:
      "Umur Bumi diperkirakan sekitar...",

      options: [
        "450 tahun",
        "4.500 tahun",
        "4,5 juta tahun",
        "4,5 miliar tahun"
      ],

      answer:
      "4,5 miliar tahun"
    },

    {
      question:
      "Planet terbesar di tata surya adalah...",

      options: [
        "Bumi",
        "Mars",
        "Jupiter",
        "Merkurius"
      ],

      answer:
      "Jupiter"
    },

    {
      question:
      "Makhluk hidup membutuhkan ... untuk bernapas.",

      options: [
        "Pasir",
        "Udara",
        "Batu",
        "Awan"
      ],

      answer:
      "Udara"
    }

  ]
},

      // =========================
      // MATERI 2
      // =========================

      {
  title: "Siang dan Malam",

  description:
  "Mengapa terjadi siang dan malam di Bumi?",

  start: {

    tutor:
    "Halo penjelajah! 🌍 Pernahkah kamu bertanya mengapa pagi berganti siang, lalu malam datang setelahnya? Yuk kita cari tahu rahasianya!",

    choices: [

      {
  text: "Apa itu rotasi Bumi?",

  response: {

    tutor:
    "Rotasi Bumi adalah pergerakan Bumi berputar pada porosnya. Rotasi inilah yang menyebabkan terjadinya siang dan malam.",

    choices: [

      {
        text: "Bumi berputar ke arah mana?",

        response: {

          tutor:
          "Bumi berputar dari barat ke timur. Karena itu Matahari tampak terbit di timur dan terbenam di barat.",

          choices: [

            {
              text: "Apakah Matahari sebenarnya bergerak?",

              response: {

                tutor:
                "Tidak. Yang bergerak adalah Bumi. Pergerakan Matahari yang kita lihat hanyalah akibat rotasi Bumi.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            },

            {
              text: "Apakah semua planet berputar?",

              response: {

                tutor:
                "Ya. Hampir semua planet berputar pada porosnya, hanya kecepatannya yang berbeda-beda.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      },

      {
        text: "Berapa lama satu putaran?",

        response: {

          tutor:
          "Satu kali rotasi Bumi berlangsung sekitar 24 jam.",

          choices: [

            {
              text: "Mengapa tidak tepat 24 jam?",

              response: {

                tutor:
                "Sebenarnya rotasi Bumi sedikit kurang dari 24 jam, tetapi untuk kehidupan sehari-hari dibulatkan menjadi 24 jam.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            },

            {
              text: "Apa yang terjadi selama 24 jam itu?",

              response: {

                tutor:
                "Selama rotasi berlangsung, wilayah-wilayah di Bumi bergantian menerima cahaya Matahari sehingga terjadi siang dan malam.",

                choices: [
                  {
                    text: "Selesai",
                    end: true
                  }
                ]
              }
            }

          ]
        }
      }

    ]
  }
}

    ]
  },

  quiz: [

    {
      question:
      "Rotasi Bumi adalah...",

      options: [
        "Pergerakan Bumi mengelilingi Matahari",
        "Perputaran Bumi pada porosnya",
        "Pergerakan Bulan mengelilingi Bumi",
        "Perubahan cuaca"
      ],

      answer:
      "Perputaran Bumi pada porosnya"
    },

    {
      question:
      "Satu kali rotasi Bumi berlangsung selama...",

      options: [
        "12 jam",
        "24 jam",
        "30 hari",
        "365 hari"
      ],

      answer:
      "24 jam"
    },

    {
      question:
      "Bumi berputar dari arah...",

      options: [
        "Timur ke Barat",
        "Utara ke Selatan",
        "Barat ke Timur",
        "Selatan ke Utara"
      ],

      answer:
      "Barat ke Timur"
    },

    {
      question:
      "Bagian Bumi yang menghadap Matahari mengalami...",

      options: [
        "Malam",
        "Hujan",
        "Siang",
        "Gerhana"
      ],

      answer:
      "Siang"
    },

    {
      question:
      "Jika Bumi berhenti berputar, salah satu dampaknya adalah...",

      options: [
        "Semua wilayah memiliki cuaca sama",
        "Siang dan malam tetap normal",
        "Sebagian wilayah terus siang atau terus malam",
        "Bumi menjadi lebih kecil"
      ],

      answer:
      "Sebagian wilayah terus siang atau terus malam"
    }

  ]
},

    ], // ← PENUTUP materials

  }, // ← PENUTUP tema Tata 

];

// =========================
// STATE
// =========================

let introIndex = 0;

let selectedTheme = 0;

let tempThemeIndex = null;

let materialIndex = 0;

let questionIndex = 0;

let score = 0;

let isProcessing = false;

let exploredChoices = [];

let completedTopics = [];

let currentMainTopic = null;

let currentMaterial =
  themes[selectedTheme]
    .materials[materialIndex];

let currentNode =
  currentMaterial.start;


  function updateHeader(
        title,
        desc,
        bg
){

  const header =
    document.getElementById(
      "dynamicHeader"
    );

  header.classList.remove(
    "hidden"
  );

  document
    .getElementById(
      "headerTitle"
    )
    .innerText = title;

  document
    .getElementById(
      "headerDesc"
    )
    .innerText = desc;

  header.style.backgroundImage =
    `url('${bg}')`;
}
//==================
//next intro
//=====================
function loadIntro(){

  const introText =
    document.getElementById(
      "introText"
    );

  introText.innerText =
    introDialog[0];

  introText.classList.add(
    "fadeIn"
  );

}

function nextIntro(){

  introIndex++;

  if(introIndex >= introDialog.length){

    startLearning();
    return;
  }

  const introText =
  document.getElementById(
    "introText"
  );

introText.classList.remove(
  "fadeIn"
);

void introText.offsetWidth;

introText.innerText =
  introDialog[introIndex];

introText.classList.add(
  "fadeIn"
);
}



// =========================
// START
// =========================

function startLearning() {

  document
    .getElementById("homePage")
    .classList.add("hidden");

  // TAMPILKAN THEME PAGE
  document
    .getElementById("themePage")
    .classList.remove("hidden");

  //Uptema heder
  updateHeader(
    "Pilih Petualangan Belajarmu",
    "Pilih tema yang ingin dipelajari hari ini",
    "aset gambar/bg-netral.jpg"
    );

  loadThemes();
}

// =========================
// LOAD THEMES
// =========================

function loadThemes() {

  const themeList =
    document.getElementById(
      "themeList"
    );

  themeList.innerHTML = "";

  themes.forEach(
    (theme, index) => {

      const card =
        document.createElement("div");

      card.className =
        "themeCard";

      card.innerHTML = `
        <img
          src="${theme.gambar}"
          class="themeImage"
        >

        <div class="themeInfo">
          <h3>${theme.nama}</h3>
          <p>${theme.deskripsi}</p>

        </div>
      `;

      card.onclick = () => {
        openModal(index);
      };
      themeList.appendChild(card);
    }
  );
}

function openModal(index){

  tempThemeIndex = index;

  document
    .getElementById("modalTitle")
    .innerText =
      themes[index].nama;

  document
    .getElementById("modalText")
    .innerText =
      `Mulai tema ${themes[index].nama}?`;

  document
    .getElementById("themeModal")
    .classList.remove("hidden");
}

function closeModal(){

  document
    .getElementById("themeModal")
    .classList.add("hidden");
}

function confirmModal(){

  selectedTheme =
    tempThemeIndex;

  closeModal();

  confirmTheme();
}

// =========================
// CONFIRM THEME
// =========================

function confirmTheme() {

  if(selectedTheme === null){

  alert(
    "Pilih tema terlebih dahulu!"
  );

  return;
}

  materialIndex = 0;
  questionIndex = 0;
  score = 0;

  currentMaterial =
    themes[selectedTheme]
      .materials[materialIndex];

  currentNode =
    currentMaterial.start;

  document
    .getElementById("themePage")
    .classList.add("hidden");

  document
    .getElementById("materialPage")
    .classList.remove("hidden");

  startMaterial();
}

// =========================
// START MATERIAL
// =========================

function startMaterial() {

  exploredChoices = [];
  completedTopics = [];

  updateHeader(
    currentMaterial.title,
    currentMaterial.description,
    themes[selectedTheme].gambar
  );

  isProcessing = false;

  const chatArea =
    document.getElementById("chatArea");

  chatArea.innerHTML = "";

  addTutorChat(
    currentMaterial.start.tutor
  );

  showChoices(
    currentMaterial.start.choices
  );
}

// =========================
// fitur chat
// =========================

function addTutorChat(text){

  const wrapper =
    document.createElement("div");

      wrapper.className =
        "tutorWrapper";

      const avatar =
        document.createElement("img");

      avatar.src =
        "aset gambar/mentor.png";

      avatar.className =
        "chatAvatar";

      const chat =
        document.createElement("div");

      chat.className =
        "chat tutor";

      chat.innerText =
        text;

      wrapper.appendChild(
        avatar
      );

      wrapper.appendChild(
        chat
      );

      document
        .getElementById("chatArea")
        .appendChild(wrapper);

  scrollBottom();
}

function addUserChat(text) {

  const chat =
  document.createElement("div");
  
  chat.className =
    "chat user";
    
    chat.innerText = text;
    
    document
    .getElementById("chatArea")
    .appendChild(chat);
    
  scrollBottom();
}

// =========================
// CHOICES
// =========================

function showChoices(choices) {
  
  const area =
  document.getElementById(
      "choicesArea"
    );

  area.innerHTML = "";
  
  
  choices.forEach(choice => {
    
    const btn =
    document.createElement(
      "button"
    );

    if(choice.end){
      
      btn.innerText =
      finishResponses[
          Math.floor(
            Math.random() *
            finishResponses.length
          )
        ];

      }else{

        btn.innerText =
        choice.text;
      }
      
      btn.onclick = () => {
        
        // ANTI SPAM
        if(isProcessing) return;
        
      isProcessing = true;
      
      // HAPUS PILIHAN LAMA
      area.innerHTML = "";

      if(
        currentMaterial.start.choices.includes(choice)
      ){
        currentMainTopic = choice.text;
      }

      let displayText =
      btn.innerText;

addUserChat(displayText);

if(
      !exploredChoices.includes(
        choice.text
      )
      ){
        exploredChoices.push(
          choice.text
        );
      }
      
      // RESPONSE DIALOG
      if(choice.response){
        
        showTyping();
        
        setTimeout(() => {

          removeTyping();
          
          addTutorChat(
            choice.response.tutor
          );
          
          currentNode =
            choice.response;

            showChoices(
              choice.response.choices
            );
            
          isProcessing = false;

        }, 1800);
      }

      // LANJUT KE QUIZ
      if(choice.end){

        showTyping();
        
        setTimeout(() => {

    removeTyping();
    
    
    if(
      currentMainTopic &&
      !completedTopics.includes(
    currentMainTopic
  )
){
  completedTopics.push(
    currentMainTopic
  );
}

const totalTopic =
      currentMaterial.start.choices.length;
      
    if(
      completedTopics.length >=
      totalTopic
    ){
      
      showMotivationAndQuiz();
      
    }else{
      
      const randomReply =
          yopipiReplies[
            Math.floor(
              Math.random() *
              yopipiReplies.length
            )
          ];
      
        addTutorChat(
          randomReply
        );
      
      const remainingChoices =
      currentMaterial.start.choices.filter(
        choice =>
          !completedTopics.includes(
            choice.text
          )
      );


      showChoices(
        remainingChoices
      );
    }

    isProcessing = false;

  },1500);
}
    
    if(
      exploredChoices.includes(
        choice.text
      )
    ){
      btn.innerText =
        "✓ " + choice.text;
    }

  };
  area.appendChild(btn);

  }); 
}

// =========================
// Kuis soal
// =========================

function startQuiz() {

  document
    .getElementById("materialPage")
    .classList.add("hidden");

  document
    .getElementById("quizPage")
    .classList.remove("hidden");

  showQuestion();
}

function showQuestion() {

  const question =
    currentMaterial.quiz[
    questionIndex
    ];

  document
    .getElementById(
      "questionNumber"
    )
    .innerText =
    `Soal ${questionIndex + 1
    }/${currentMaterial.quiz.length
    }`;

  document
    .getElementById(
      "scoreText"
    )
    .innerText =
    `Skor: ${score}`;

  document
    .getElementById(
      "questionText"
    )
    .innerText =
    question.question;

  const area =
    document.getElementById(
      "optionsArea"
    );

  area.innerHTML = "";

  question.options.forEach(
    option => {

      const btn =
        document.createElement(
          "button"
        );

      btn.innerText =
        option;

      btn.onclick = () => {

        if (
          option ===
          question.answer
        ) {
          score += 100 /
  currentMaterial.quiz.length;
        }

        questionIndex++;

        if (
          questionIndex <
          currentMaterial.quiz.length
        ) {

          showQuestion();

        } else {

          showResult();
        }
      };

      area.appendChild(btn);
    }
  );
}

// =========================
// RESULT
// =========================

function showResult() {

  document
    .getElementById("quizPage")
    .classList.add("hidden");

  document
    .getElementById("resultPage")
    .classList.remove("hidden");


  score = Math.round(score);

  document
    .getElementById("finalScore")
    .innerText =
    score;

  const resultText =
    document.getElementById(
      "resultText"
    );

  const nextBtn =
    document.getElementById(
      "nextMaterialBtn"
    );

  const retryBtn =
    document.getElementById(
      "retryMaterialBtn"
    );

  if (score === 100) {

    resultText.innerText =
      "Hebat! Semua jawaban benar 🚀";

    nextBtn.style.display =
      "inline-block";

    retryBtn.style.display =
      "none";

  } else {

    resultText.innerText =
      "Masih ada jawaban yang salah 🌍";

    nextBtn.style.display =
      "none";

    retryBtn.style.display =
      "inline-block";
  }
}

// =========================
// RETRY QUIZ
// =========================

function retryQuiz() {

  questionIndex = 0;
  score = 0;

  document
    .getElementById("resultPage")
    .classList.add("hidden");

  document
    .getElementById("quizPage")
    .classList.remove("hidden");

  showQuestion();
}

// =========================
// RETRY MATERIAL
// =========================

function retryMaterial() {

  questionIndex = 0;
  score = 0;

  document
    .getElementById("resultPage")
    .classList.add("hidden");

  document
    .getElementById("materialPage")
    .classList.remove("hidden");

  startMaterial();
}

/// =========================
// NEXT MATERIAL
// =========================

function nextMaterial() {

  materialIndex++;

  // JIKA SUDAH HABIS
  if (
    materialIndex >=
    themes[selectedTheme].materials.length
  ) {

    alert(
      "Semua materi selesai 🚀"
    );

    return;
  }

  // RESET
  questionIndex = 0;
  score = 0;

  currentMaterial =
    themes[selectedTheme]
      .materials[materialIndex];

  currentNode =
    currentMaterial.start;

  // HIDE RESULT
  document
    .getElementById("resultPage")
    .classList.add("hidden");

  // SHOW MATERIAL
  document
    .getElementById("materialPage")
    .classList.remove("hidden");

  // LOAD MATERIAL
  startMaterial();
}

// =========================
// AUTO SCROLL
// =========================

function scrollBottom() {

  const chatArea =
    document.getElementById(
      "chatArea"
    );

  chatArea.scrollTop =
    chatArea.scrollHeight;
}

//=======================
//Teyping
//=======================
function showTyping(){

  const typing =
    document.createElement("div");

  typing.className =
    "chat tutor typing";

  typing.id = "typingBubble";

  typing.innerHTML =
    "<span>.</span><span>.</span><span>.</span>";

  document
    .getElementById("chatArea")
    .appendChild(typing);

  scrollBottom();
}

//=====================
//fix bug spam
//=====================
function removeTyping(){

  const typing =
    document.getElementById(
      "typingBubble"
    );

  if(typing){
    typing.remove();
  }

}

//======================
//pilihan teks quiz
//======================

const motivations = [

  "Hebat! Kamu sudah menjelajahi semua topik 🚀",

  "Belajar itu proses, bukan sulap 😆",

  "Yopipi bangga dengan perjalananmu 🌍",

  "Semua topik sudah selesai. Saatnya kuis!",

  "Keren! Kamu sudah menyelesaikan seluruh pembahasan."
];

const finishResponses = [

  "Aku sudah mengerti 🌍",

  "Pertanyaanku sudah terjawab ✨",

  "Yuk lanjut belajar lagi! 📚",

  "Oke, sekarang aku paham 😎",

  "Yopipi, lanjut ke topik berikutnya! 🚀"

];

const yopipiReplies = [

  "Hebat! Kita lanjut ke topik berikutnya 🚀",

  "Mantap! Kamu cepat memahami materi 🌍",

  "Yopipi senang mendengarnya 😆",

  "Baik, mari kita jelajahi hal berikutnya ✨",

  "Siap! Petualangan belajar berlanjut 🚀"

];

      function showMotivationAndQuiz(){

            const randomText =
              motivations[
                Math.floor(
                  Math.random() *
                  motivations.length
                )
              ];

            addTutorChat(
              randomText
            );

            const area =
              document.getElementById(
                "choicesArea"
              );

            area.innerHTML = "";

            const btn =
              document.createElement(
                "button"
              );

            btn.innerText =
              "Ayo Mulai Kuis 🚀";

            btn.onclick =
              startQuiz;

            area.appendChild(
              btn
            );
          }

document
  .getElementById( "dynamicHeader" )
  .classList.add( "hidden" );

document
.getElementById ("confirmModalBtn") .onclick = confirmModal;

document .getElementById( "nextIntroBtn" ) .onclick =nextIntro;

loadIntro();

