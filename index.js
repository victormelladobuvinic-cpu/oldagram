const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const userInfo = document.getElementById('user-info')

function getArrayOfPost(x) {
   
  for (let info of posts) {
        userInfo.innerHTML +=
     `<div id='user-info'>
                <div class='flex-sistem'>
                <img class='user-photo' id='user-avatar' src='${info.avatar}'>
                <div class='info-container'>
                    <h1 id='user-name' class='name'>${info.name}</h1>
                    <h2 class='location' id='user-location'>${info.location}</h2>
                </div>
                </div>
            </div>
            <div class='post'>
            <img  class='post-img' id='user-post' src='${info.post}'>
            </div>
            <div class='post-body'>
                <div class='action-icons'>
                    <img class='icon' src='images/icon-heart.png'>
                    <img class='icon' src='images/icon-comment.png'>
                    <img class='icon' src='images/icon-dm.png'>
                </div>
                <p class='like-count' id='likes'>21,492 likes</p>
                <p class='username-caption' id='user-comment'><span>${info.username}</span>${info.comment}</p>
     </div>`      
    
    
  }
  
   }
   
   getArrayOfPost(posts)

