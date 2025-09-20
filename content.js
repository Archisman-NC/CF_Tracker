const bookmarkImgUrl = chrome.runtime.getURL("assets/bookmark.png")



const addBookmarkButton = () => {
    const BookmarkButton = document.createElement('img');
    BookmarkButton.id = 'add-bookmark-button';
    BookmarkButton.src = bookmarkImgUrl;

    BookmarkButton.style.height = '30px';
    BookmarkButton.style.width = '30px';

    const askDoubtButton = document.getElementsByClassName("time-limit")[0];

    askDoubtButton.insertAdjacentElement('beforebegin',BookmarkButton);




}

window.addEventListener("load",addBookmarkButton)