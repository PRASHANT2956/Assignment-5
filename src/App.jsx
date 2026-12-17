import useFetch from './hooks/useFetch.js';

const PHOTOS_URL = 'https://jsonplaceholder.typicode.com/photos?_limit=48';

function PhotoCard({ photo }) {
  return (
    <article className="photo-card">
      <img
        className="photo-image"
        src={photo.thumbnailUrl}
        alt={photo.title}
        loading="lazy"
      />
      <p className="photo-title">{photo.title}</p>
    </article>
  );
}

export default function App() {
  const { data, loading, error, refetch } = useFetch(PHOTOS_URL);
  const photos = Array.isArray(data) ? data : [];

  return (
    <main className="photos-page">
      <h1>Photos</h1>

      {loading && (
        <p className="message" role="status" aria-live="polite">
          Loading photos…
        </p>
      )}

      {!loading && error && (
        <div className="message error-message" role="alert">
          <p>Could not load photos: {error.message}</p>
          <button onClick={refetch} type="button">
            Try again
          </button>
        </div>
      )}

      {!loading && !error && !Array.isArray(data) && (
        <div className="message error-message" role="alert">
          <p>The API returned data in an unexpected format.</p>
          <button onClick={refetch} type="button">
            Try again
          </button>
        </div>
      )}

      {!loading && !error && photos.length > 0 && (
        <section className="photo-grid" aria-label="Photo gallery">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </section>
      )}

      {!loading && !error && Array.isArray(data) && photos.length === 0 && (
        <p className="message">No photos found.</p>
      )}
    </main>
  );
}
