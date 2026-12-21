export default function Facilities() {
  return (
    <section className="video-section" id="facilities">
      <div className="wrapper-special">
        <div className="filled-heading">
          <div className="heading_wrap">
            <h2 className="split-lines">
              A federal business development department without the overhead of
              one.
            </h2>
          </div>
        </div>

        <div className="video">
          <div className="video-box">
            <div className="icon-box"></div>
            <div className="overlay-video"></div>

            <div className="video-embed w-embed">
              <img
                src="/images/facilities-technician.webp"
                srcSet="/images/facilities-technician-560.webp 560w, /images/facilities-technician.webp 1020w"
                sizes="auto, (max-width: 767px) 300px, 100vw"
                loading="lazy"
                alt=""
                className="still"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
