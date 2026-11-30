// print('hello world)
console.log('hello world')

// age = 18
// name = 'john'
// isActive = False
// score = 12.64
// courses = ['data structure', 'python', 'OS']
// course_scores = { 'data structure':12.5 , 'python':18, 'OS':20}
age = 20 
ligal_age = 18
name = 'john'
isActive = false
score = 12.64
courses = ['data structure', 'python', 'OS']
course_scores = { 'data structure':12.5 , 'python':18, 'OS':20}
course_number = 2
console.log(`User : ${name} age : ${age} course : (${courses[course_number]} ${course_scores[courses[course_number]]})`)

// if age<18:
//      print('verfied')
// elif age==18:
//      print('edge case')
// else:
//      print('under age')

if(age<=18){
    console.log('verfied')
}
else if (age==18){
    console.log('edge case')

}
else{
    console.log('under age')
}

// for i in range(len(courses)):
//      print(courses[i])

for(i=0 ; i<courses.length ; i=i+1){
    console.log(courses[i])

}
// def SomeName(a, b, c):
//      print('test')
//      return a+b+c
function SomeName(a, b, c){
    SomeName()
    return a+b+c
}


// task1 js
product = 'something'
price = 100
count = 3
discount = 10
console.log(`final price : ${ (price*count) - (((price*count)/100) * discount) }`)

// task2 js

email = 'johndoe@gamil.com'

if (email.includes('@') && email.indexOf('@')<email.indexOf('.') && email.length >= 8){

    console.log('passed')

}
else{
    console.log('failed')
}
// task3 js
// *
// **
// ***
// ****
// *****
// ******

//      *
//     ***
//    *****
//   *******
//  *********
// ***********

const rows = 12;
row_string = ''
for(i=1; i<=rows ; i++){
    row_string += '*'
    console.log(row_string)
}

row_spaces = '';
row_stars = '';

for(i=1; i<=rows ; i++){

    for(j=1; j<=rows-i ; j++){
        row_spaces+=' ';
    }

    for(j=1; j<=i*2-1 ; j++){
        row_stars+='*';
    }
    console.log(row_spaces+row_stars)
    row_spaces = '';
    row_stars = '';
}


function toggle_modal(){
    document.getElementById('overlay').classList.toggle('active')
    document.getElementById('modal').classList.toggle('side-bar-open')
}

function toggle_nav(){
    console.log('test')
    document.getElementById('nav').classList.toggle('nav-open')
}

document.getElementById('logo').addEventListener('mouseenter', toggle_nav)
document.getElementById('logo').addEventListener('mouseout', toggle_nav)




function toggle_contact(){

    document.getElementById('contact').classList.toggle('active')
    document.getElementById('overlay').classList.toggle('active')
}



counter = 0;
max = document.querySelectorAll('.slider a').length
function goIndex(index){
    document.getElementById('slider').style.transform = `translateX(-${index*100}vw)`
}
function next(){
    counter++;
    counter = counter % max;
    goIndex(counter)
}
function prev(){
    counter--;
    counter = (counter + max) % max;
    goIndex(counter);
}

setInterval(next,5000)
// setTimeout(next(),5000)


    // simplyCountdown(".my-super-countdown", {
    //     year: 2027,
    //     month: 12,
    //     day: 25,
    // });
    
// =================================inputs==============================
function clear_notif(type){
    document.getElementById('notif').classList.remove(type)
    document.getElementById('message').textContent = ''
    document.getElementById('notif').style.display = 'none'
}

function notif(message, type){
    document.getElementById('notif').classList.add(type)
    document.getElementById('message').textContent = message
    document.getElementById('notif').style.display = 'block'
    setTimeout( () => clear_notif(type),5000)
}
    passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]).{8,}$/
    usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/
    emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/


function submit(){
    username = document.getElementById('username').value
    email = document.getElementById('email').value
    pass1 = document.getElementById('pass1').value
    pass2 = document.getElementById('pass2').value


    notif_list = []
    if(!passRegex.test(pass1) || pass1 != pass2){
        notif('پسورد شما مناسب نیست','info')

        // notif_dict = {
        //     'message' : 'پسورد شما مناسب نیست',
        //     'type': 'error',
        // }

        // notif_list.push(notif_dict)
        
    }
    else if(!usernameRegex.test(username)){
        notif('نام کاربری شما مناسب نیست','info')

        // notif_dict = {
        //     'message' : 'نام کاربری شما مناسب نیست',
        //     'type': 'info',
        // }
        // notif_list.push(notif_dict)
        
    }



    CreateNotifDict(notif_list)
    // console.log(username)
    // console.log(email)
    // console.log(pass1)
    // console.log(pass2)
}

// x = document.createElement('h1')
// x.textContent = 'hello world'
// x.classList.add('test')
// x.style.backgroundColor = 'red'

// document.getElementById('notif-area').appendChild(x)


// function CreateNotifDict( notif_list ){
//     // notif_list = []
//     // notif_dict = {
//     //     'message' : 'this is my first message',
//     //     'type': 'error',
//     // }

//     // notif_list.push(notif_dict)
//     // notif_list.push(notif_dict)
//     // notif_list.push(notif_dict)
//     // notif_list.push(notif_dict)
//     // notif_list.push(notif_dict)

//     for(i=0; i<notif_list.length; i++){
//         div = document.createElement('div')
//         div.classList.add('notif2')
//         div.classList.add(notif_list[i]['type'])

//         h1 = document.createElement('h3')
//         h1.textContent = notif_list[i]['message']

//         div.appendChild(h1)
//         document.getElementById('notif-area').appendChild(div)
//     }


// }


// function checkInput(){
//     username = document.getElementById('username').value
//     if(!passRegex.test(username)){
//         notif('پسورد شما مناسب نیست','error')
//     }

//     else{
//         console.log('test')
//         notif('پسورد شما مناسب است','success')
//     }
    

// }

// document.getElementById('username').addEventListener('keypress', checkInput)



localStorage.setItem('test','reza')
localStorage.getItem('test')
localStorage.removeItem('test')
localStorage.clear()

JSON.stringify()
JSON.parse()