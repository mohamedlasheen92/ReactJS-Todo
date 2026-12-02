// disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:bg-gray-400
interface IProps {
  page: number;
  pageCount: number;
  onPrevClick: () => void;
  onNextClick: () => void;
  isLoading?: boolean;
  total: number;
}
const Paginator = ({ page, pageCount, onPrevClick, onNextClick, total, isLoading }: IProps) => {
  return (
    <div className="flex flex-col items-center space-y-5 mx-auto my-10">
      <p className="text-gray-500 font-semibold">
        Page <span className="text-black ">{page}</span> to <span className="text-black ">{pageCount} </span>
        of <span className="text-black ">{total}</span> Records
      </p>
      {pageCount > 1 && <div className="flex items-center">
        <button
          type="button"
          className="bg-gray-800 cursor-pointer text-white rounded-l-md border-r border-gray-100 py-2 hover:bg-indigo-700 duration-300 hover:text-white px-3
          disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:bg-gray-400"
          disabled={page === 1 || isLoading}
          onClick={onPrevClick}
        >
          <div className="flex flex-row align-middle">
            <svg className="w-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              ></path>
            </svg>
            <p className="ml-2">Prev</p>
          </div>
        </button>

        <button
          type="button"
          className="bg-gray-800 cursor-pointer text-white rounded-r-md py-2 border-l border-gray-200 hover:bg-indigo-700 duration-300 hover:text-white px-3 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:bg-gray-400"
          disabled={page === pageCount || isLoading}
          onClick={onNextClick}
        >
          <div className="flex flex-row align-middle">
            <span className="mr-2">Next</span>
            <svg className="w-5 ml-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              ></path>
            </svg>
          </div>
        </button>
      </div>}
    </div>
  );
};

export default Paginator;
