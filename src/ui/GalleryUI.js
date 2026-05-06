export class GalleryUI{

    static renderPhotos(photos){

        const gallery=document.getElementById("gallery");

        gallery.innerHTML="";

        photos.forEach((photo,index)=>{

            gallery.innerHTML+=`

                <div class="photo-card">

                    <img 
                        src="${photo.image}" 
                        alt="${photo.title}"
                        class="gallery-image"
                    >

                    <div class="photo-info">

                        <h3>${photo.title}</h3>

                        <p>${photo.category}</p>

                        <button class="favorite-btn" data-index="${index}">
                            ${photo.isFavorite ? "★ Favori" : "☆ Favoriye Ekle"}
                        </button>

                    </div>

                </div>

            `;

        });

        this.addModalEvents(photos);
        this.addFavoriteEvents(photos);

    }

    static addModalEvents(photos){

        const images=document.querySelectorAll(".gallery-image");

        const modal=document.getElementById("modal");

        const modalImage=document.getElementById("modalImage");

        const modalTitle=document.getElementById("modalTitle");

        const modalDescription=document.getElementById("modalDescription");

        const closeBtn=document.getElementById("closeBtn");

        images.forEach((image,index)=>{

            image.addEventListener("click",()=>{

                modal.style.display="flex";

                modalImage.src=photos[index].image;

                modalTitle.textContent=photos[index].title;

                modalDescription.textContent=photos[index].description;

            });

        });

        closeBtn.addEventListener("click",()=>{

            modal.style.display="none";

        });

    }

    static addFavoriteEvents(photos){

        const favoriteButtons=document.querySelectorAll(".favorite-btn");

        favoriteButtons.forEach(button=>{

            button.addEventListener("click",()=>{

                const index=button.dataset.index;

                photos[index].toggleFavorite();

window.galleryService.saveFavorites();

this.renderPhotos(photos);

            });

        });

    }

}