import FeatureCard, {
  FeatureCardProps,
} from "@qtc-repo/ui/components/Features/FeatureCard";

const Features = ({
  features,
  header,
}: {
  features: FeatureCardProps[];
  header: string;
}) => {
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-xl ">
        <h2 className="mb-8 lg:mb-16 text-3xl font-extrabold tracking-tight leading-tight text-center text-gray-900 md:mb-8 dark:text-white md:text-4xl">
          {header}
        </h2>
        <div className="space-y-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 xl:gap-8 sm:space-y-0 md:mb-8 md:mt-12">
          {features?.map((feature) => {
            return <FeatureCard {...feature} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
