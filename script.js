
let musicList = JSON.parse(localStorage.getItem(`musicList`)) || [];
let editId = null;
let delId = null;


const formTitle = document.getElementById(`formTitle`);
const titleInput = document.getElementById(`title`);
const artistInput = document.getElementById(`artist`);
const songTable = document.getElementById(`songTable`);
const submitBtn = document.getElementById(`submitBtn`);
const errorTitle = document.getElementById(`error-title`);
const errorArtist = document.getElementById(`error-artist`);
const search = document.getElementById(`search`);
const delBox = document.getElementById(`del-box`);
const confirmDel = document.getElementById(`confirmDel`);
const refuseDel = document.getElementById(`refuseDel`);
const toastBox = document.getElementById(`toastBox`);

let addSuccess = 'Đã thêm thành công';


function saveToLocal() {
    localStorage.setItem('musicList', JSON.stringify(musicList));
}

function validateValue() {
    let title = titleInput.value.trim();
    let artist = artistInput.value.trim();

    let isValid = true;
    if (!title) {
        errorTitle.classList.remove(`hidden`);
        titleInput.style.border = "2px solid red"
        isValid = false;
    }
    if (!artist) {
        errorArtist.classList.remove(`hidden`);
        artistInput.style.border = "2px solid red";
        isValid = false;
    }

    if (!isValid) return;
    return { title, artist};
}

function clearError() {
    errorArtist.classList.add(`hidden`);
    errorTitle.classList.add(`hidden`);
    titleInput.style.border = "none";
    artistInput.style.border = "none";
}

function resetInput() {
    titleInput.value = ``;
    artistInput.value = ``;
    formTitle.innerHTML = "🎵 Thêm bài hát";
    submitBtn.innerHTML = "Thêm";
    clearError();
}

function createMusic(music, index) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${music.title}</td>
            <td>${music.artist}</td>
            <td>
                <button class = "edit-btn" onclick = "editData(${music.id})">Sửa</button>
                <button class = "del-btn" onclick = "delData(${music.id})">Xóa</button>
            </td>
        `;
    return tr;
}

function handleDisplay() {
    songTable.innerHTML = ``;
    musicList.forEach((music, index) => {
        let row = createMusic(music, index);
        songTable.appendChild(row);
    });
}

function handleSubmit() {
    let data = validateValue(); // {title, artist}

    if (!data) return;

    if (editId === null) {
        let newMusic = {
            id: Date.now(),
            title: data.title,
            artist: data.artist
        }
        musicList.push(newMusic);
        toastNotification(addSuccess);
    } else {
        updateData(editId);
    }
    resetInput();
    clearError();
    handleDisplay();
    saveToLocal();
}

function editData(id) {
    const music = musicList.find(music => music.id === id);

    if (!music) return;

    editId = id;

    titleInput.value = music.title;
    artistInput.value = music.artist;

    formTitle.innerHTML = "Sửa thông tin bài hát";
    submitBtn.innerHTML = "Cập nhật";

    titleInput.focus();
}

function updateData(id) {
    const music = musicList.find(music => music.id === id);
    if (!music) return;

    let data = validateValue();
    if (!data) return;

    music.title = data.title;
    music.artist = data.artist;

    toastNotification("Cập nhật thành công");
    editId = null;


}

function delData(id) {
    const music = musicList.find(music => music.id === id);
    if (!music) return;

    delId = id;
    delBox.classList.remove("hidden");

    if (editId == id) {
        resetInput();
    }
}


function searchMusic() {
    let music = search.value.trim();

    let result = musicList.filter(m => m.title.toLowerCase().includes(music.toLowerCase()));

    songTable.innerHTML = ``;
    result.forEach((music, index) => {
        let row = createMusic(music, index);
        songTable.appendChild(row);
    });
}

function toastNotification(msg) {
    let toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    toastBox.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}



function init() {
    titleInput.focus();
    handleDisplay();
    search.addEventListener("input", searchMusic);

    confirmDel.addEventListener("click", () => {
        if (delId != null) {
            musicList = musicList.filter(m => m.id !== delId);
            toastNotification("Đã xóa thành công");
            delId = null;
        }
        delBox.classList.add("hidden");
        handleDisplay();
        saveToLocal();
    });

    refuseDel.addEventListener("click", () => {
        delId = null;
        delBox.classList.add("hidden");
    });

}

// Chạy chương trình
init();


