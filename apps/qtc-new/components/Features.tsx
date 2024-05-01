import Image from "next/image";

const Features = ({ data }: any) => {
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-xl ">
        <h2 className="mb-8 lg:mb-16 text-3xl font-extrabold tracking-tight leading-tight text-center text-gray-900 md:mb-8 dark:text-white md:text-4xl">
          PPI tax refunds has featured on
        </h2>
        <div className="space-y-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 xl:gap-8 sm:space-y-0 md:mb-8 md:mt-12">
          {data?.map((item: any) => {
            return (
              <a
                href={item?.href}
                target="__blank"
                className="block py-12 px-8 text-center bg-gray-50 rounded dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Image
                  src={item?.image}
                  alt=""
                  className="mx-auto text-gray-600 dark:text-gray-400"
                  priority
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
