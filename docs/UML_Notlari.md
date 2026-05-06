# UML DİYAGRAM NOTLARI

## Use Case Diagram

### Aktörler
- Ziyaretçi
- Admin

### Ziyaretçi İşlemleri
- Fotoğrafları görüntüle
- Fotoğraf ara
- Kategori filtrele
- Favorilere ekle
- Tema değiştir

### Admin İşlemleri
- Fotoğraf ekle
- Fotoğraf sil
- Fotoğraf düzenle

---

## Class Diagram

### GalleryItem
- id
- title
+ displayInfo()

### Photo extends GalleryItem
- image
- description
- isFavorite
+ toggleFavorite()

### GalleryService
+ getAllPhotos()
+ filterByCategory()
+ searchPhotos()
+ saveFavorites()

### GalleryUI
+ renderPhotos()
+ addModalEvents()
+ addFavoriteEvents()
