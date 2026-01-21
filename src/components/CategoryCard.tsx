interface CategoryCardProps {
  title: string;
  discount: string;
  image: string;
}

export const CategoryCard = ({ title, discount, image }: CategoryCardProps) => {
  return (
    <a
      href="#"
      className="group block bg-card rounded-lg overflow-hidden shadow-card hover-lift"
    >
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 text-center">
        <h3 className="font-bold text-foreground">{title}</h3>
        <p className="text-primary font-semibold text-sm mt-1">{discount}</p>
      </div>
    </a>
  );
};
