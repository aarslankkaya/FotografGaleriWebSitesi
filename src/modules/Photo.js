import { GalleryItem } from "./GalleryItem.js";

export class Photo extends GalleryItem{

    #image;
    #description;
    #isFavorite;

    constructor(id,title,category,image,description,isFavorite=false){

        super(id,title);

        this.category=category;
        this.#image=image;
        this.#description=description;
        this.#isFavorite=isFavorite;

    }

    get image(){
        return this.#image;
    }

    get description(){
        return this.#description;
    }

    get isFavorite(){
        return this.#isFavorite;
    }

    toggleFavorite(){
        this.#isFavorite=!this.#isFavorite;
    }

    displayInfo(){
        return `${this.title} - ${this.category}`;
    }

}