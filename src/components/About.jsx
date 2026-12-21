import { Link } from "react-router-dom";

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
                Your first or next federal opportunity may be closer than you
                think. See how much the government spends in your industry,
                which agencies buy your services and how awards are distributed
                among competing firms today.
              </div>
            </div>

            <Link
              className="button-cta border_not_fill w-inline-block"
              to="/industries"
            >
              <div className="txt-box">
                <div className="text-block-4">Explore your industry with us</div>
              </div>

              <div className="arrow-box">
                <img
                  alt=""
                  className="arrow-image"
                  src="/images/b773f4789d1d.svg" width="25" height="25"
                />
              </div>
            </Link>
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
            src="/images/washington-sunset-02.webp"
          />
        </div>
      </div>
    </section>
  );
}
