export class GalleryService{

    constructor(photos){

        this.photos=photos;

        this.loadFavorites();

    }

    getAllPhotos(){

        return this.photos;

    }

    filterByCategory(category){

        if(category==="Tümü"){

            return this.photos;

        }

        return this.photos.filter(
            photo=>photo.category===category
        );

    }

    searchPhotos(text){

        return this.photos.filter(photo=>

            photo.title
            .toLowerCase()
            .includes(text.toLowerCase())

        );

    }

    saveFavorites(){

        const favoriteData=this.photos.map(photo=>({

            id:photo.id,
            isFavorite:photo.isFavorite

        }));

        localStorage.setItem(
            "favoritePhotos",
            JSON.stringify(favoriteData)
        );

    }

    loadFavorites(){

        const savedData=localStorage.getItem("favoritePhotos");

        if(savedData){

            const parsedData=JSON.parse(savedData);

            this.photos.forEach(photo=>{

                const savedPhoto=parsedData.find(
                    item=>item.id===photo.id
                );

                if(savedPhoto && savedPhoto.isFavorite){

                    photo.toggleFavorite();

                }

            });

        }

    }

}