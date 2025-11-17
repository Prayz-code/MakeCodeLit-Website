const loginPage = document.getElementById('loginPage');
const LoginForm = document.getElementById('LoginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const errorMsg = document.getElementById('errorMsg');
const adminPage = document.getElementById('adminPage');
const VisitWebiste = document.getElementById('VisitWebsite');

debugger
const correctUsername = "makecodelit@gmail.com";
const correctPassword = "ilovecoding123";

LoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    debugger
      const username = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      if(password === correctPassword && username === correctUsername){
        debugger
       loginPage.style.display = "none";
       adminPage.style.setProperty('display', 'block', 'important');
    }else{
        errorMsg.style.display = 'block';
    }
     
    });

    //Admin Page

const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');
const loginBtn = document.getElementById('loginBtn');
const dashboard = document.getElementById('dashboard');

VisitWebiste.addEventListener('click', (e) => {
    e.preventDefault();
      adminPage.style.display = 'none';
      dashboard.style.setProperty('display', 'block', 'important');
    });


    // Dashboard Page
const pictureOne = document.getElementById("picture-one");

pictureOne.addEventListener("click", (event) => {
    event.target.style.background = '#6d6e78';
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
});

const pictureTwo = document.getElementById("picture-two");

 pictureTwo.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

const pictureThree = document.getElementById("picture-three");

 pictureThree.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

 const pictureFour = document.getElementById("picture-four");

 pictureFour.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

 const pictureFive = document.getElementById("picture-five");

 pictureFive.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

 const pictureSix = document.getElementById("picture-six");

 pictureSix.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

 const pictureSeven = document.getElementById("picture-seven");

 pictureSeven.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

 const pictureEight = document.getElementById("picture-eight");

 pictureEight.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

 const pictureNine = document.getElementById("picture-nine");

 pictureNine.addEventListener("click", (event) => {
    event.target.style.background = "#6d6e78";
    event.target.style.color = "#fff";
    event.target.style.border = '4px solid #fff';
    event.target.style.borderRadius = '10px';
    event.target.style.fontStyle = 'italic';
 });

 

 //Log Out
 logoutBtn.addEventListener('click', () => {
      dashboard.style.display = 'none';
      adminPage.style.display = 'none';
      loginPage.style.display = 'block';
      LoginForm.reset();
      errorMsg.style.display = 'none';
    });