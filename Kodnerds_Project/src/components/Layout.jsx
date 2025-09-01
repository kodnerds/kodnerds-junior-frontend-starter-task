import Footer from "./Footer";
import Header from "./header";
import Card from "./Card";

const Layout = ({ data }) => {
  return (
    <section>
      <Header />
      <main className="grid grid-cols-1 gap-2 md:grid-cols-3 lg:grid-cols-5 items-stretch px-0 md:px-20 my-6 ">
        {data &&
          data.map((item) => {
            return <Card key={item.id} {...item} />;
          })}
      </main>
    
    </section>
  );
};

export default Layout;
