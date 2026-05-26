const beyblades = [
  {
    name: "Brave Valkyrie",
    type: "Attack",
    image: "Brave Valkyrie.png",
    attack: 9,
    defense: 5,
    stamina: 6,
    burst: 6,
    featured: true,
    detail: "Brave Valkyrie is a fast attack type Beyblade that focuses on strong hits."
  },
  {
    name: "Rage Longinus",
    type: "Attack",
    image: "Rage Longinus.png",
    attack: 10,
    defense: 6,
    stamina: 5,
    burst: 7,
    featured: true,
    detail: "Rage Longinus is an aggressive attack type with very strong smash attacks."
  },
  {
    name: "World Spriggan",
    type: "Balance",
    image: "World Spriggan.png",
    attack: 8,
    defense: 8,
    stamina: 7,
    burst: 8,
    featured: false,
    detail: "World Spriggan is a balance type that can handle attack, defense, and stamina."
  },
  {
    name: "Vanish Fafnir",
    type: "Stamina",
    image: "Vanish Fafnir.png",
    attack: 5,
    defense: 7,
    stamina: 10,
    burst: 7,
    featured: false,
    detail: "Vanish Fafnir is a stamina type that is good at lasting long in battle."
  },
  {
    name: "Guilty Longinus",
    type: "Attack",
    image: "Guilty Longinus.png",
    attack: 10,
    defense: 6,
    stamina: 5,
    burst: 8,
    featured: true,
    detail: "Guilty Longinus is a powerful left-spin attack type with heavy hits."
  },
  {
    name: "Burst Spriggan",
    type: "Balance",
    image: "Burst Spriggan.png",
    attack: 8,
    defense: 8,
    stamina: 8,
    burst: 8,
    featured: false,
    detail: "Burst Spriggan is a balance type that is useful in many different matchups."
  },
  {
    name: "Wind Knight",
    type: "Defense",
    image: "Wind Knight.png",
    attack: 5,
    defense: 9,
    stamina: 8,
    burst: 7,
    featured: false,
    detail: "Wind Knight is a defense type that is built to take hits and stay steady."
  },
  {
    name: "Ultimate Valkyrie",
    type: "Attack",
    image: "Ultimate Valkyrie.png",
    attack: 10,
    defense: 5,
    stamina: 6,
    burst: 7,
    featured: true,
    detail: "Ultimate Valkyrie is an attack type made for speed and strong contact."
  },
  {
    name: "Cho-Z Achilles",
    type: "Balance",
    image: "Cho-Z Achilles.png",
    attack: 8,
    defense: 7,
    stamina: 7,
    burst: 8,
    featured: false,
    detail: "Cho-Z Achilles is a balance type with solid attack and defense."
  },
  {
    name: "Geist Fafnir",
    type: "Stamina",
    image: "Geist Fafnir.png",
    attack: 5,
    defense: 7,
    stamina: 9,
    burst: 6,
    featured: false,
    detail: "Geist Fafnir is a stamina type that focuses on outlasting opponents."
  },
  {
    name: "Spriggan Requiem",
    type: "Balance",
    image: "Spriggan Requiem.png",
    attack: 8,
    defense: 8,
    stamina: 8,
    burst: 8,
    featured: true,
    detail: "Spriggan Requiem is a balance type with strong all-around stats."
  },
  {
    name: "Drain Fafnir",
    type: "Stamina",
    image: "Drain Fafnir.png",
    attack: 4,
    defense: 7,
    stamina: 9,
    burst: 6,
    featured: false,
    detail: "Drain Fafnir is a stamina type that is known for spin stealing."
  },
  {
    name: "Judgement Joker",
    type: "Attack",
    image: "Judgement Joker.png",
    attack: 9,
    defense: 5,
    stamina: 5,
    burst: 6,
    featured: false,
    detail: "Judgement Joker is an attack type that focuses on hard and risky hits."
  },
  {
    name: "Prime Apocalypse",
    type: "Attack",
    image: "Prime Apocalypse.png",
    attack: 9,
    defense: 6,
    stamina: 5,
    burst: 8,
    featured: false,
    detail: "Prime Apocalypse is an attack type with strong burst resistance."
  },
  {
    name: "Dynamite Belial",
    type: "Balance",
    image: "Dynamite Belial.png",
    attack: 8,
    defense: 7,
    stamina: 7,
    burst: 8,
    featured: false,
    detail: "Dynamite Belial is a balance type that has a mix of attack and defense."
  }
];

const beyContainer = document.querySelector("#beyContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

const modal = document.querySelector("#beyModal");
const modalTitle = document.querySelector("#modalTitle");
const modalType = document.querySelector("#modalType");
const modalStats = document.querySelector("#modalStats");
const modalDetail = document.querySelector("#modalDetail");
const closeModal = document.querySelector("#closeModal");

console.log(beyblades);

function render(list) {
  beyContainer.innerHTML = "";

  list.forEach(function(bey) {
    let card = document.createElement("div");
    card.classList.add("col-12", "col-md-6", "col-lg-4");

    let featuredClass = "";
    let featuredText = "";

    if (bey.featured === true) {
      featuredClass = "featured-card";
      featuredText = "<p class='featured-label'>Featured Beyblade</p>";
    }

    card.innerHTML = `
      <div class="card h-100 text-center ${featuredClass}">
        <div class="card-body">
          <img src="${bey.image}" alt="${bey.name}" class="bey-img">

          <h3>${bey.name}</h3>
          ${featuredText}

          <span class="type-badge ${bey.type}">${bey.type}</span>

          <p>Attack: ${bey.attack}/10</p>
          <p>Defense: ${bey.defense}/10</p>
          <p>Stamina: ${bey.stamina}/10</p>
          <p>Burst Resistance: ${bey.burst}/10</p>

          <button class="btn btn-light more-info-btn">More Info</button>
        </div>
      </div>
    `;

    let btn = card.querySelector(".more-info-btn");

    btn.addEventListener("click", function() {
      modalTitle.textContent = bey.name;
      modalType.textContent = "Type: " + bey.type;

      modalStats.textContent =
        "Attack: " + bey.attack + "/10, " +
        "Defense: " + bey.defense + "/10, " +
        "Stamina: " + bey.stamina + "/10, " +
        "Burst Resistance: " + bey.burst + "/10";

      modalDetail.textContent = bey.detail;

      modal.classList.remove("hidden");
    });

    beyContainer.appendChild(card);
  });
}

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    let selected = button.dataset.type;

    if (selected === "all") {
      render(beyblades);
    } else {
      const filteredList = beyblades.filter(function(bey) {
        return bey.type === selected;
      });

      render(filteredList);
    }
  });
});

closeModal.addEventListener("click", function() {
  modal.classList.add("hidden");
});

render(beyblades);