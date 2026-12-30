import { ArrowUpRight, MonitorSmartphone, Code2, Layers3, ShieldCheck} from 'lucide-react';
function ServicesSection() {

    const services = [
        {
            n: '01',
            icon: MonitorSmartphone,
            title: 'Business websites',
            text: 'A confident online home for your business. Clear messaging, considered design and a smooth experience on every screen.',
            tags: ['Responsive design', 'Custom layouts', 'SEO foundations'],
        },
        {
            n: '02',
            icon: Code2,
            title: 'Web applications',
            text: 'Purpose-built tools that make work easier — from customer portals to internal systems and interactive platforms.',
            tags: [
                'Custom functionality',
                'Secure architecture',
                'Scalable foundations',
            ],
        },
        {
            n: '03',
            icon: Layers3,
            title: 'E-commerce',
            text: 'Make it easy for customers to discover, understand and buy what you offer with a storefront built around your products.',
            tags: ['Product catalogues', 'Checkout integration', 'Order journeys'],
        },
        {
            n: '04',
            icon: ShieldCheck,
            title: 'Maintenance & support',
            text: 'Keep your website healthy after launch with practical updates, improvements and ongoing technical care.',
            tags: ['Content updates', 'Bug fixes', 'Performance checks'],
        },
    ];

    return (
        <section className="section services-section" id="services">
          <div className="section-head">
            <div>
              <div className="eyebrow dark-eye">01 / WHAT WE DO</div>
              <h2>
                Digital work.
                <br />
                <em>Real purpose.</em>
              </h2>
            </div>
            <p className="section-aside">
              From your first online presence to a custom platform, we bring
              design thinking and practical development together.
            </p>
          </div>
          <div className="service-list">
            {services.map(item => {
              const Icon = item.icon;
              return (
                <article className="service-row" key={item.n}>
                  <div className="service-number">{item.n}</div>
                  <div className="service-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <div className="service-main">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <div className="service-tags">
                      {item.tags.map(tag => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <a
                    className="round-arrow"
                    href="#contact"
                    aria-label={`Enquire about ${item.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>
    );
}

export default ServicesSection;