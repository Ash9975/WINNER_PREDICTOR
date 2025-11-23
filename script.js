var btn = document.querySelector('button')
const arr = [
  {
    name: "Chennai Super Kings",
    primary: "https://i.pinimg.com/1200x/f4/f7/29/f4f72900e7c6a740671060479818611f.jpg",
    secondary: "#F9CD05",
    text:'#120c36ff'
  },
  {
    name: "Mumbai Indians",
    primary: "https://i.pinimg.com/1200x/58/5c/f6/585cf63e91114ff4a65c107079225961.jpg",
    secondary: "#004BA0",
    text:'#cac3efff'
  },
  {
    name: "Royal Challengers Bengaluru",
    primary: "https://i.pinimg.com/1200x/dc/e0/65/dce065bb46bb1f99e5e8bb92f6918783.jpg",
    secondary: "#D71920",
    text:'gold'
  },
  {
    name: "Kolkata Knight Riders",
    primary: "https://i.pinimg.com/736x/53/02/1c/53021cb90d1bae11cacf9d3452f94de2.jpg",
    secondary: "#3A225D",
    text:'gold'
  },
  {
    name: "Rajasthan Royals",
    primary: "https://i.pinimg.com/736x/f6/4b/24/f64b245bae309568bad5469d330d6b05.jpg",
    secondary: "#EA1A85",
    text:'#fff5f5ff'
  },
  {
    name: "Sunrisers Hyderabad",
    primary: "https://i.pinimg.com/736x/38/a5/5f/38a55f8497a9b5f43404cd6888b343b3.jpg",
    secondary: "#F26522",
    text:'#000000'
  },
  {
    name: "Delhi Capitals",
    primary: "https://i.pinimg.com/736x/6b/d6/db/6bd6db027a3327c61967b3315d756625.jpg",
    secondary: "#17479E",
    text:'#df0a0a'
  },
  {
    name: "Punjab Kings",
    primary: "https://i.pinimg.com/736x/24/39/ca/2439ca238def8f62e811539aee9fc638.jpg",
    secondary: "#D71920",
    text:'grey'
  },
  {
    name: "Gujarat Titans",
    primary: "https://i.pinimg.com/1200x/92/27/cf/9227cffff7139597e445374d0e094830.jpg",
    secondary: "#1B2133",
    text:'#ffffff'
  },
  {
    name: "Lucknow Super Giants",
    primary: "https://i.pinimg.com/1200x/82/ce/e9/82cee9392ced0a676ce0b17d43a26a74.jpg",
    secondary: "#2565AE",
    text:'#ea6913'
  }
];

var span = document.querySelector('span')
var body = document.body
var card = document.getElementById('Card')


btn.addEventListener('click', function () {
    var a = Math.floor(Math.random() * arr.length)
    span.innerHTML=arr[a].name
    span.style.color=arr[a].text
    body.style.backgroundImage=`url(${arr[a].primary})`
    card.style.backgroundColor=arr[a].secondary

})