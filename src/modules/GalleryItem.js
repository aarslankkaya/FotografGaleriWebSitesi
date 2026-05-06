export class GalleryItem{

    constructor(id,title){

        this.id=id;
        this.title=title;

    }

    displayInfo(){

        return `${this.id} - ${this.title}`;

    }

}