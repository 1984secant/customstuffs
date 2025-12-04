/* ------------------------------------ Click on login and Sign Up to  changue and view the effect
---------------------------------------
*/
let theirName = document.getElementById("nameSelect");
let guild = document.getElementById("guildSelect");
let race = document.querySelectorAll("input[type='radio']");
let area = document.getElementById("areaSelect");
let phrase = document.getElementById("phraseSelect");
let sub = document.getElementById("submit");
let cle = document.getElementById("clear");
let chosen;
sub.addEventListener('click', create);
cle.addEventListener('click', refresh);

const time_to_show_login = 400;
const time_to_hidden_login = 200;

function change_to_login() {
document.querySelector('.cont_forms').className = "cont_forms cont_forms_active_login";  
document.querySelector('.cont_form_login').style.display = "block";
            

setTimeout(function(){  document.querySelector('.cont_form_login').style.opacity = "1"; },time_to_show_login);  
 
// setTimeout(function(){    
// document.querySelector('.cont_form_sign_up').style.display = "none";
// },time_to_hidden_login);  
  }

  function create() {
    for(let i = 0; i < race.length; i++){
      if(race[i].checked){
        chosen = race[i].value;
      }
    }
    document.getElementById("title").style.display = "none";
    var picked = area.options[area.selectedIndex].text;
    var selected = guild.options[guild.selectedIndex].text;
    document.getElementById("phraseOutput").innerHTML = "\"" + phrase.value + "\"";
    document.getElementById("output").innerHTML =  theirName.value  + " is a/an " + chosen + " who is a member of the " + selected + ". They enjoy lounging around at " + picked + "." ;
  }

  function refresh(){
    window.location.reload();
  }