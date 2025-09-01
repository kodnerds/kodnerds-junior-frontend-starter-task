import Layout from "../components/Layout";
import data from "../data/data.json";
import { useState } from "react";
import Footer from "../components/Footer";

const Page = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [numberOfPosts] = useState(5);

  const indexOfLastPost = currentPage * numberOfPosts;
  const indexOfFirstPost = indexOfLastPost - numberOfPosts;
  const CurrentPosts = data.slice(indexOfFirstPost, indexOfLastPost);

  const paginate = (Pagenumber) => {
    setCurrentPage(Pagenumber);
  };
  return (
    <div>
      <Layout data={CurrentPosts} />
      <Footer
        numberOfPosts={numberOfPosts}
        totalPosts={data.length}
        paginate={paginate}
        currentPage={currentPage}
      />
    </div>
  );
};

export default Page;
