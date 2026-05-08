const brands = [1, 2, 3, 4, 5, 6];

export default function Brands() {
  return (
    <section className="brands-2 brands-7 section section-padding-top-bottom">
      <div className="container">
        <div className="flex flex-wrap">
          <div className="w-full">
            <div className="brands-2__header brands-7__header">
              <span className="title orvio_title_anim">OUR CLIENTS &amp; PARTNERS</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap row-padding-top">
          <div className="w-full">
            <div className="brands-2__items-wrapper brands-7__items-wrapper fade-anim">
              {brands.map((n) => (
                <div key={n} className="brands-2__item brands-7__item">
                  <img src={`/assets/images/page-7/brands/brandsbrands-${n}.png`} alt="brand" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
