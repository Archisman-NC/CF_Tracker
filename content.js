const bookmarkImgUrl = chrome.runtime.getURL("assets/bookmark.png")
const CF_PROBLEM_KEY = "CF_PROBLEM_KEY";

const addBookmarkButton = () => {
    const BookmarkButton = document.createElement('img');
    BookmarkButton.id = 'add-bookmark-button';
    BookmarkButton.src = bookmarkImgUrl;

    BookmarkButton.style.height = '30px';
    BookmarkButton.style.width = '30px';

    const askDoubtButton = document.getElementsByClassName("time-limit")[0];

    askDoubtButton.insertAdjacentElement('beforebegin',BookmarkButton);

    BookmarkButton.addEventListener("click",addNewBookmarkHandler)
}

window.addEventListener("load",addBookmarkButton)

function extractUniqueId(url) {
  const key = "problem/";
  const idx = url.indexOf(key);
  if (idx === -1) return null;  
  return url.substring(idx + key.length);
}

const addNewBookmarkHandler = async () => {
    console.log("Bookmark button clicked");

    const currentBookmarks = await getCurrectBookmarks();
    const cfProblemUrl = window.location.href;
    const uniqueId = extractUniqueId(cfProblemUrl)
    const problemName = document.querySelector(".problem-statement .title").innerText;

    if(currentBookmarks.some((bookmark)=>bookmark.id == uniqueId)) return ;

    const bookmarkObj = {
        id:uniqueId,
        name:problemName,
        url:cfProblemUrl
    }

    const updatedBookmarks = [...currentBookmarks,bookmarkObj]

    chrome.storage.sync.set({ [CF_PROBLEM_KEY]: updatedBookmarks }, () => {
    if (chrome.runtime.lastError) {
        console.error("Storage error:", chrome.runtime.lastError);
    } else {
        console.log("Updated the current bookmarks to ", updatedBookmarks);
    }
});
 


} 

const getCurrectBookmarks = () => {

    return new Promise((resolve,reject)=>{
        chrome.storage.sync.get([CF_PROBLEM_KEY],(results)=>{
            resolve(results[CF_PROBLEM_KEY] || []);
        })
    })
    
}

