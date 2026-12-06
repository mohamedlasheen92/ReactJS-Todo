import { Fragment, useEffect, useState, type ChangeEvent } from "react";
import Paginator from "../components/Paginator";
import Skeleton from "../components/ui/Skeleton";
import useAuthenticatedQuery from "../hooks/useAuthenticatedQuery";
import axiosInstance from "../config/axiosConfig";
import { fakerAZ } from "@faker-js/faker";
import Button from "../components/ui/Button";
import { initFlowbite } from "flowbite";


const Todos = () => {
  const dataStr = localStorage.getItem('loggedInUser');
  const userData = dataStr ? JSON.parse(dataStr) : null;
  const [page, setPage] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pageSize, setPageSize] = useState<number>(25);
  const [sortBy, setSortBy] = useState<"asc" | "desc">("asc");

  const { isPending, data, isFetching, refetch } = useAuthenticatedQuery({
    queryKey: [`todos-page-${page}`, `${pageSize}`, `${sortBy}`],
    url: `/api/todos?pagination[pageSize]=${pageSize}&pagination[page]=${page}&sort[0]=createdAt:${sortBy}`,
    configObj: {
      headers: {
        Authorization: `Bearer ${userData.jwt}`
      }
    }
  })

  const onPrevClick = () => {
    setPage(page - 1);
    // refetch();
  }
  const onNextClick = () => {
    setPage(page + 1);
    // refetch();
  }

  const generateTodos = async () => {

    try {
      setIsGenerating(true);
      for (let i = 0; i < 10; ++i) {
        await axiosInstance.post(`/api/todos`,
          {
            data: {
              title: fakerAZ.word.words(5), description: fakerAZ.lorem.paragraph(2), user: { "connect": [userData.user.documentId] }
            }
          }, {
          headers: {
            Authorization: `Bearer ${userData.jwt}`
          }
        })

      }
      refetch();
    } catch (error) {
      console.log(error);
    } finally {
      setIsGenerating(false);
    }


  }
  const onSelectPageSize = (event: ChangeEvent<HTMLSelectElement>) => {
    setPageSize(+event.target.value);
    // refetch();
  }
  const onSortBy = (event: ChangeEvent<HTMLSelectElement>) => {
    const val = event.target.value as "asc" | "desc";
    setSortBy(val);
  }
  useEffect(() => {
    initFlowbite();          // re-scan the DOM for data-popover, data-modal, and so on
  });

  if (isPending) return <Skeleton showButtons={false} count={7} />;

  return (
    <>
      <div className="flex justify-between items-center mb-10">
        <Button onClick={() => generateTodos()} loading={isGenerating} >Generate Todos</Button>
        <div className="flex items-center justify-between space-x-2 text-md">
          <select value={pageSize} onChange={(e) => onSelectPageSize(e)} className="border-2 border-indigo-600 rounded-md p-2 focus:border-3 focus:border-indigo-600 outline-none" >
            <option disabled>Page Size</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <select className="border-2 border-indigo-600 rounded-md p-2 focus:border-3 focus:border-indigo-600 outline-none" value={sortBy} onChange={(e) => onSortBy(e)}>
            <option disabled>Sort By</option>
            <option value="asc">Oldest</option>
            <option value="desc">Latest</option>
          </select>
        </div>
      </div>
      {data?.data?.length ? (data.data.map(({ id, title, description }: { id: number, title: string, description: string }) => {
        return <Fragment key={id}>
          <div className="  hover:bg-gray-100 duration-300 rounded-md even:bg-gray-100 p-3">
            <p className="w-fit font-semibold cursor-pointer" data-popover-target={`popover-todo-${id}`}
              data-popover-trigger="hover"
              data-popover-placement="top"
            >{title}</p>
            <div
              data-popover
              id={`popover-todo-${id}`}
              role="tooltip"
              className=" z-10 invisible inline-block w-60 text-xs bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 transition-opacity duration-300 dark:bg-gray-800 dark:border-gray-600"
            >
              <div className="px-3 py-2 bg-gray-100 border-b border-gray-200 rounded-t-lg dark:bg-gray-700 dark:border-gray-600">
                <h3 className="font-semibold text-gray-900 wrap-break-word dark:text-white">{title}</h3>
              </div>
              <div className="px-3 py-2">
                <p className="text-gray-700 wrap-break-word line-clamp-6 dark:text-gray-300">
                  {description || "No description"}
                </p>
              </div>
              <div data-popper-arrow></div>
            </div>
          </div>
        </Fragment>
      }))
        : <h3 className=" text-center text-2xl font-medium text-gray-500 dark:text-gray-400 no-todos animate-bounce">No Todos Found</h3>}


      <Paginator page={page} pageCount={data?.meta.pagination.pageCount} onPrevClick={onPrevClick} onNextClick={onNextClick} total={data?.meta.pagination.total} isLoading={isFetching} />
    </>
  )
}

export default Todos;