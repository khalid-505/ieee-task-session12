let posts = [
  {
    name: "Ahmed Ali",
    time: "2h ago",
    image: "https://picsum.photos/400/200?random=1",
    caption: "Weekend trip with the family 🌄",
    likes: 120,
  },
  {
    name: "Mona Hassan",
    time: "5h ago",
    image: "https://picsum.photos/400/200?random=2",
    caption: "My coding setup for tonight 💻",
    likes: 85,
  },
  {
    name: "Omar Khaled",
    time: "1d ago",
    image: "https://picsum.photos/400/200?random=3",
    caption: "Meet my new best friend 🐻",
    likes: 240,
  },
  {
    name: "Sara Mahmoud",
    time: "3h ago",
    image: "https://picsum.photos/400/200?random=4",
    caption: "Pizza night with friends 🍕",
    likes: 64,
  },
  {
    name: "Youssef Adel",
    time: "2d ago",
    image: "https://picsum.photos/400/200?random=5",
    caption: "Sunset at the beach 🌅",
    likes: 310,
  },
  {
    name: "Nour Ibrahim",
    time: "3d ago",
    image: "https://picsum.photos/400/200?random=6",
    caption: "Study day, wish me luck 📚",
    likes: 47,
  },
];

document.body.style.cssText = `
  font-family:sans-serif ;
  box-sizing: border-box;
  margin:0px;
  padding:0px;
`;
// header

let header = document.createElement("h1");
header.textContent = "My Posts";
document.body.appendChild(header);

header.style.cssText = `
  text-align:center
`;

// Posts
let section = document.createElement("section");
section.style.cssText = `
    
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  gap: 40px;
    
  `;
document.body.appendChild(section);
posts.map((e) => {
  let div = document.createElement("div");
  let postName = document.createElement("h3");
  let postTime = document.createElement("p");
  let postImg = document.createElement("img");
  let postDesc = document.createElement("p");
  let postLikes = document.createElement("p");
  let postLikeBtn = document.createElement("button");
  section.appendChild(div);

  postName.textContent = e.name;
  postTime.textContent = e.time;
  postImg.src = e.image;
  postImg.alt = "image";
  postDesc.textContent = e.caption;
  postLikes.textContent = e.likes;
  postLikeBtn.textContent = "❤️ like";

  // styling
  div.style.cssText = `
  width: 100%;
  border:1px solid #eee;
  padding: 10px;
  border-radius:10px;
  box-shadow:1px 1px 5px #eee;
  `;

  postImg.style.cssText = `
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius:5px;
  `;

  postLikeBtn.style.cssText = `
  border-radius:5px;
  border:none;
  padding:5px;
  cursor:pointer;
`;

  let liked = false;

  postLikeBtn.onclick = () => {
    if (liked === false) {
      postLikes.textContent = Number(postLikes.textContent) + 1;
      postLikeBtn.style.cssText = `
    border-radius:5px;
    border:none;
    padding:5px;
    cursor:pointer;
    background-color:#ff5959;
    color:white;
    `;

      liked = true;
    } else {
      postLikes.textContent = Number(postLikes.textContent) - 1;
      postLikeBtn.style.cssText = `
    border-radius:5px;
    border:none;
    padding:5px;
    cursor:pointer;
    color:white;
    `;
      liked = false;
    }
  };

  return div.append(
    postName,
    postTime,
    postImg,
    postDesc,
    postLikes,
    postLikeBtn,
  );
});

let footer = document.createElement("footer");
let descFooter = document.createElement("p");
descFooter.textContent = "Created By KH3LΞD ⚡👨‍💻";

footer.style.cssText = `

  margin:0px;
  padding:5px;
  width:100%;
  background-color:#181856;
`;
descFooter.style.cssText = `
  color:#dcd2d2;
  text-align:center;

`;
document.body.appendChild(footer);
footer.appendChild(descFooter);
