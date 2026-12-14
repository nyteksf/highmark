export default function About() {
  return (
    <section className="cta-section" id="about">
      <div className="wrapper-cta">
        <div className="flex-cta-top">
          <div className="tag-box-wrap">
            <div className="tag-box">
              <div className="dot"></div>
              <div className="tag-txt">Who we are</div>
            </div>
          </div>

          <div className="headline-cta">
            <h3 className="h3">
              We help established American businesses enter, compete and grow in
              the federal marketplace.
            </h3>
          </div>
        </div>

        <div className="cta-bottom">
          <div className="percentage">
            <div className="ch-box">
              <div className="text-block">
                Right now, your very first or next federal opportunity may be
                closer within reach than assumed. See for yourself.
              </div>
            </div>

            <a
              className="button-cta border_not_fill w-inline-block"
              href="#capabilities"
            >
              <div className="txt-box">
                <div className="text-block-4">Explore capabilities</div>
              </div>

              <div className="arrow-box">
                <img
                  alt=""
                  className="arrow-image"
                  src="/images/b773f4789d1d.svg"
                />
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="background-box">
        <div className="overlay-background"></div>

        <div className="desktop-background">
          <img
            alt="Washington, D.C., skyline at sunset."
            className="image"
            sizes="(max-width: 3200px) 100vw, 3200px"
            src="/images/washington-sunset-02.png"
          />
        </div>
      </div>
    </section>
  );
}
