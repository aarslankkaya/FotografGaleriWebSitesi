import { photos } from "../data/photos.js";
import { Photo } from "../modules/Photo.js";
import { GalleryService } from "../services/GalleryService.js";
import { GalleryUI } from "../ui/GalleryUI.js";

try{

    const photoObjects=photos.map(photo=>

       new Photo(
    photo.id,
    photo.title,
    photo.category,
    photo.image,
    photo.description,
    photo.isFavorite
)

    );

    const galleryService=new GalleryService(photoObjects);

    GalleryUI.renderPhotos(
        galleryService.getAllPhotos()
    );
    window.galleryService=galleryService;

    // CATEGORY BUTTONS

    const buttons=document.querySelectorAll(".category-btn");

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            const category=button.dataset.category;

            const filteredPhotos=
                galleryService.filterByCategory(category);

            GalleryUI.renderPhotos(filteredPhotos);

        });

    });

    // SEARCH

    const searchInput=document.getElementById("searchInput");

    searchInput.addEventListener("input",()=>{

        const text=searchInput.value;

        const searchedPhotos=
            galleryService.searchPhotos(text);

        GalleryUI.renderPhotos(searchedPhotos);

    });
// THEME SYSTEM

const themeBtn=document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeBtn.textContent="☀️ Aydınlık Mod";

        localStorage.setItem("theme","dark");

    }else{

        themeBtn.textContent="🌙 Karanlık Mod";

        localStorage.setItem("theme","light");

    }

});

const savedTheme=localStorage.getItem("theme");

if(savedTheme==="dark"){

    document.body.classList.add("dark-mode");

    themeBtn.textContent="☀️ Aydınlık Mod";

}
}catch(error){

    console.error("HATA:",error);

}