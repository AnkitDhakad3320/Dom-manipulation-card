console.log("Hello World");


const getUsersurl = "https://jsonplaceholder.typicode.com/users";
const userCardTemplate = document.querySelector(".container");
const usersContainer = document.querySelector(".users");
console.log(userCardTemplate.content);


function getUser(){ 
    axios.get(getUsersurl) 
    .then(response =>{
        const users = response.data;
        renderUsers(users);
        console.log(users);
    })
    .catch(error =>{
        console.log("error in getting users data", error);
    })
}
getUser();



function renderUsers(users){
    users.forEach((user)=>{
        const card = userCardTemplate.content.cloneNode(true);
        
        card.querySelector(".name").textContent = user.name;
        card.querySelector(".email").textContent = user.email;
        card.querySelector(".username").textContent = user.username;
        
        card.querySelector("img").src = `https:avatar.iran.liara.run/public?${Math.random()}`;
        
        usersContainer.appendChild(card);
        console.log(user.name)

    });

    console.log(users);
} 