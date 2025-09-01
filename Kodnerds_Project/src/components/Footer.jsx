import { useState } from "react";

const Footer = ({ totalPosts, numberOfPosts, paginate, currentPage }) => {
  const pageNumbers = [];
  const [activeBtn, setActiveBtn] = useState(1);
  const handleClick = (id) => {
    setActiveBtn(id);
  };
  for (let i = 1; i <= Math.ceil(totalPosts / numberOfPosts); i++) {
    pageNumbers.push(i);
  }
  return (
    <div className="flex  items-center justify-center gap-2">
      <p
        className="text-gray-500 font-bold border border-gray-500 px-5 py-1.5  rounded-xl cursor-pointer  active:bg-blue-500 active:text-white"
        onClick={() => {
          let prev;
          currentPage !== 1 ? (prev = currentPage - 1) : (prev = 1);
          paginate(prev);
          handleClick(prev);
        }}
      >
        Previous
      </p>
      <ul className="flex flex-wrap font-bold items-center justify-center gap-0.5">
        {pageNumbers.map((number) => {
          return (
            <NavBtn
              key={number}
              number={number}
              activeBtn={activeBtn}
              handleClick={handleClick}
              paginate={paginate}
            />
          );
        })}
      </ul>
      <p
        className="text-gray-500 font-bold border border-gray-500 px-5 py-1.5  rounded-xl cursor-pointer active:bg-blue-500 active:text-white"
        onClick={() => {
          let next;
          let lastPage = pageNumbers.length;
          currentPage !== lastPage
            ? (next = currentPage + 1)
            : (next = lastPage);

          paginate(next);
          handleClick(next);
        }}
      >
        Next
      </p>
    </div>
  );
};

const NavBtn = ({ number, handleClick, activeBtn, paginate }) => {
  const isActive = number === activeBtn;
  const style = `border border-gray-500 w-10 h-10 flex  items-center justify-center rounded-lg cursor-pointer hover:bg-gray-200 ${
    isActive ? "bg-blue-500 text-white" : "bg-white text-blue-500"
  }`;
  return (
    <div >
      <li
        onClick={() => {
          paginate(number);
          handleClick(number);
        }}
        className={style}
        key={number}
      >
        {number}
      </li>
    </div>
  );
};

export default Footer;
