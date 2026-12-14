# 🎬 Filmania — Full-Stack Movie App (Node.js + React)

Kendi geliştirdiğim **Node.js** backend API'si ve **React** frontend arayüzü ile inşa ettiğim uçtan uca film keşif ve yönetim uygulaması. Bu proje, Node.js ile geliştirdiğim **ilk full-stack çalışmamdır**.

## ✨ Öne Çıkan Özellikler

- **Özel Node.js Backend:** Harici bir framework kullanmadan; istek yönlendirme (`GET`, `POST`, `DELETE`, `OPTIONS`, `404`), gövde ayrıştırma (`body-parser`), veri doğrulama (`validate-data`) ve JSON tabanlı kalıcı veri yönetimi (`movies.json`) içeren modüler yapı.
- **Film Listeleme, Detay ve Ekleme:** Ana sayfada filmleri listeleme, detay sayfasını görüntüleme ve dinamik form üzerinden yeni film ekleme akışı.
- **Kullanıcı Deneyimi:** `react-toastify` ile anlık bildirimler, `lucide-react` ikonları ve Tailwind CSS v4 ile modern, duyarlı arayüz.

## 🛠️ Kullanılan Teknolojiler

### Backend
- **Node.js** (Modüler yapı: `server.js`, `methods/`, `utils/`, `data/movies.json`)

### Frontend
- **React** (`^19.3.1`) & **React DOM** (`^19.3.1`)
- **React Router DOM** (`^7.18.7`)
- **Tailwind CSS** (`^4.3.5`)
- **Lucide React** (`^1.91.0`)
- **React Toastify** (`^11.2.0`)

## 📁 Proje Yapısı

```text
filmania/
├── backend/
│   ├── data/
│   │   └── movies.json
│   ├── methods/
│   │   ├── handle-delete.js
│   │   ├── handle-get.js
│   │   ├── handle-notfound.js
│   │   ├── handle-options.js
│   │   └── handle-post.js
│   ├── utils/
│   │   ├── body-parser.js
│   │   ├── movie-data.js
│   │   └── validate-data.js
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── Components/
    │   ├── pages/
    │   ├── service/
    │   └── utils/
    ├── package.json
    └── vite.config.js