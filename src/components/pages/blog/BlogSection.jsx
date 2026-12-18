
const blogs = [
  {
    id: 1,
    category: "Dance & Lifestyle",
    date: "Dec 12, 2026",
    title: "Finding Your Rhythm: A Beginner's Guide to Dance",
    image:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=900&q=85",
    alt: "Dancer performing on stage",
    column: "left",
    ratio: "portrait",
  },
  {
    id: 2,
    category: "Dance Inspiration",
    date: "Dec 08, 2026",
    title: "Jazz Dance: Where Energy Meets Expression",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=900&q=85",
    alt: "Contemporary dance performance",
    column: "right",
    ratio: "landscape",
  },
  {
    id: 3,
    category: "Movement & Art",
    date: "Dec 04, 2026",
    title: "The Beauty of Movement: Dancing Beyond Words",
    image:
      "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=900&q=85",
    alt: "Ballet dancer in motion",
    column: "left",
    ratio: "landscape",
  },
  {
    id: 4,
    category: "Dance Community",
    date: "Nov 28, 2026",
    title: "Partner Dancing: Building Connection Through Movement",
    image:
      "https://images.unsplash.com/photo-1547153760-18fc86324498?w=900&q=85",
    alt: "Couple dancing together",
    column: "right",
    ratio: "portrait",
  },
];

const BlogCard = ({ blog }) => {
  return (
    <article className="group mb-8 sm:mb-10">

      {/* Blog image */}
      <a
        href={`/blogs/${blog.id}`}
        className="mb-4 block overflow-hidden bg-[#E7DED6]"
      >
        <img
          src={blog.image}
          alt={blog.alt}
          loading="lazy"
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
            blog.ratio === "portrait"
              ? "aspect-[3/3.7]"
              : "aspect-[4/3]"
          }`}
        />
      </a>

      {/* Metadata */}
      <div className="mb-3 flex items-center gap-2 text-[9px] uppercase tracking-[0.15em] text-[#8B8179] sm:text-[10px]">
        <span>{blog.category}</span>
        <span className="text-[#B79C8A]">•</span>
        <span>{blog.date}</span>
      </div>

      {/* Title */}
      <a href={`/blogs/${blog.id}`}>
        <h3 className="font-heading max-w-[440px] text-[clamp(1.15rem,2vw,1.55rem)] leading-[1.25] tracking-[-0.025em] text-[#3B2A20] transition-colors duration-300 group-hover:text-[#96745D]">
          {blog.title}
        </h3>
      </a>

    </article>
  );
};

export default function BlogSection() {
  const leftBlogs = blogs.filter((blog) => blog.column === "left");
  const rightBlogs = blogs.filter((blog) => blog.column === "right");

  return (
    <section className="w-full bg-[#FAF6F5] py-20 sm:py-24 lg:py-28">
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[60px]">

        {/* Section heading */}
        <div className="mb-12 text-center sm:mb-16">
          <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.3em] text-[#A18470]">
            Stories • Inspiration • Movement
          </span>

           <h2 className="heading text-[clamp(1.8rem,4vw,3rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
            From the World of Dance
          </h2>
        </div>

        {/* Desktop masonry */}
        <div className="mx-auto hidden max-w-[1440px] grid-cols-2 gap-5 md:grid md:gap-8 lg:gap-12">

          <div>
            {leftBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          <div className="pt-0 md:pt-0">
            {rightBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

        </div>

        {/* Mobile layout */}
        <div className="mx-auto max-w-[600px] md:hidden">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

      </div>
    </section>
  );
}
