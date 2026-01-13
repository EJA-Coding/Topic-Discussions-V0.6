let inputElement = document.querySelector('.text')
let profilePicture = 'profile'


const username = sessionStorage.getItem('username');
if (username === null) {
    window.location.href = "login-page.html";
} else {

    const firstLetter = username.charAt(0).toUpperCase()
    console.log(firstLetter)
    document.querySelector('.profile-container').innerHTML = firstLetter

    function scrollChatToBottom() {
        const chatContainer = document.querySelector('.chat-container');
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    console.log(username);
    function getMessageInput(event) {
        if (event.key === 'Enter') {
            sendMessage()

        }

    }

    function sendMessage() {
        if (inputElement.value !== '' && inputElement.value.trim() !== '') {
            const messageDiv = document.createElement('div')
            const userDiv = document.createElement('div')
            const userDate = document.createElement('div')
            const date = document.createElement('div')
            const userPicture = document.createElement('div')
            const chat = document.querySelector('.js-chat')
            userDate.classList.add('user-date')
            date.classList.add('message-date')
            messageDiv.classList.add('message')
            userDiv.classList.add('username')
            const dateJS = dayjs().format('DD/MM/YY - HH:mm')
            userPicture.classList.add('user-picture-container')
            date.innerHTML = `${dateJS}`
            messageDiv.innerText = inputElement.value
            userDiv.innerText = username
            userPicture.innerHTML = firstLetter
            chat.appendChild(userDiv)
            userDate.appendChild(date)
            chat.appendChild(userDate)
            chat.appendChild(userPicture)
            chat.appendChild(messageDiv)



            inputElement.value = ''
            scrollChatToBottom()
            document.querySelector('.js-typing').innerHTML = ''
            document.querySelector('.js-typing').classList.remove('js-typing-background')
        }
    }

    function isUserTyping(event) {
        if (event.key) {
            const typing = document.querySelector('.js-typing')
            document.querySelector('.js-typing').innerText = `${username} is typing...`
            typing.classList.add('js-typing-background')
            if (event.key === 'Enter') {
                document.querySelector('.js-typing').innerHTML = ''
                typing.classList.remove('js-typing-background')
            }
            if (inputElement.value === '') {
                document.querySelector('.js-typing').innerHTML = ''
                typing.classList.remove('js-typing-background')
            }
            if (event.key === 'Backspace') {
                document.querySelector('.js-typing').innerHTML = ''
                typing.classList.remove('js-typing-background')
            }
        }
    }

    let numberTopics = 0 // only in console
    const topicName = document.querySelector('.topic-name')
    const popUp = document.querySelector('.name-topic')
    canWrite()

    function canWrite() {
        if (numberTopics === 0) {
            document.querySelector('.text').readOnly = true;
        } else {
            document.querySelector('.text').readOnly = false;
        }
    }

    function isEnter(event) {
        if (event.key === 'Enter') {
            createTopic()
        }
    }

    function showPopUp() {
        popUp.classList.add('show')
        document.querySelector('body').classList.add('pointer')
        document.querySelector('.topic-get').classList.add('affiche')
    }

    function closePopUp() {
        popUp.classList.remove('show')
        document.querySelector('body').classList.remove('pointer')
        document.querySelector('.error1').classList.remove('showerror')
        document.querySelector('.topic-get').classList.remove('affiche')
        document.querySelector('.topic-create-input').value = ''
    }

    function createTopic() {
        document.querySelector('.topic-get').classList.remove('affiche')

        const topicTypedName = document.querySelector('.topic-create-input')

        const topicsContainer = document.querySelector('.topics-container')

        const newTopic = document.createElement('div')

        const textInput = document.querySelector('.text')

        let topicID = topicTypedName.value.trim()
        if (topicID === '') {
            console.error('cannot create topics error code : 1')
            document.querySelector('.error1').classList.add('showerror')
        } else {
            newTopic.classList.add('topics')
            newTopic.innerHTML = `${topicID} <img src="index/pictures/484662.png" class="delete-topic-icon" onclick="deleteTopic(this)">`
            document.querySelector('.topics-container').appendChild(newTopic)
            numberTopics += 1
            canWrite()
            console.log(numberTopics)
            topicTypedName.value = ''
            popUp.classList.remove('show')
            document.querySelector('body').classList.remove('pointer')
            document.querySelector('.error1').classList.remove('showerror')
            newTopic.onclick = function () {
                if (newTopic.classList.contains('topics-selected')) {
                    newTopic.classList.remove('topics-selected')
                    topicName.innerHTML = ''
                } else {
                    newTopic.classList.add('topics-selected')
                    topicName.innerText = topicID
                }

            }

        }
    }


    function deleteTopic(imgElement) {
        numberTopics -= 1
        console.log(numberTopics)
        imgElement.parentElement.remove();
        topicName.innerHTML = ''
        event.stopPropagation();
    }




}

function getProfileInfos() {
    let creationDate = sessionStorage.getItem('date')
    const userInfos = document.querySelector('.profile-infos')
    userInfos.innerHTML = ` <div class="one">
                                    <div class="profile">${username.charAt(0).toUpperCase()}</div>
                                    <p>
                                    <p class="username-style">${username}</p>
                                    <BR>
                                    <span class="creation-date"> Signed up on ${creationDate}</span>
                                    </p>
                                </div>
                                <div class="two">
                                    <hr class="line">
                                    <p class="user-bio">Juste là pour discuter et faire des rencontres sympa.</p>
                                </div>
                                <button class="log-out-button" onclick="logOut()" >LOG OUT</buttton>`
    userInfos.classList.toggle('open')
    document.querySelector('body').classList.toggle('pointer')
    document.querySelector('.profile-container').classList.toggle('open')
    document.querySelector('.profile-get').classList.toggle('affiche')
    document.querySelector('.profile-container').classList.add('z')
}


function logOut() {
    window.location.href = "../../../login-page.html";
}


/* ------------------------------NOTIFS------------------------------- */


let notifCount = 7

const notifsElementContainer = document.querySelector('.notif-count-container')
const notifsElement = document.querySelector('.notif-count')
notifsElement.innerHTML = notifCount


function updateNotif() {
    if (notifCount === undefined) {
        console.error('error while loading notifs');
        notifCount = 0;
        notifsElement.innerHTML = notifCount
    }

    if (notifCount === 0) {
        notifsElementContainer.classList.add('cache')
    } else {
        notifsElementContainer.classList.remove('cache')
    }

    if (notifCount < 10) {
        notifsElement.classList.add('notif-count-less')
    } else {
        notifsElement.classList.remove('notif-count-less')
    }

    if (notifCount > 99) {
        notifsElement.innerHTML = '99+'
        notifsElement.classList.add('notif-count-plus')
    } else {
        notifsElement.classList.remove('notif-count-plus')
    }
}

updateNotif()
const notifsContainer = document.querySelector('.see-notifs')

function seeNotifs() {
    notifCount = 0
    updateNotif()
    notifsContainer.classList.toggle('show')
}


function newNotif() {
    updateNotif()
}



/* --------------------------------------------------SETTINGS------------------------------------------------- */

const settingsPage = document.querySelector('.full-settings');

function showSettings() {
    settingsPage.classList.toggle('get-settings')
    document.querySelector('.global-container').classList.toggle('pointer')

}